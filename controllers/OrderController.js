import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { OrderModel } from '../models/OrderModel.js';
import { ProductModel } from '../models/ProductModel.js';
import { AddressModel } from '../models/AddressModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { CustomerModel } from '../models/Customer.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { AeropayUserAccount } from '../models/AeroPayUserAccount.js';
import { AeroPayMerchantAccountSettingModel } from '../models/AeroPayMerchantAccountSetting.js';
import { aeroPayTokenGeneration } from './AeropayMerchantAccountSetting.js';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { PaymentProcessingModel } from '../models/PaymentProcessingModel.js';
import Obj from 'mongoose';
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
import { SeedProductModel } from '../models/SeedProduct.js';
import { UserModel } from '../models/UserModel.js';
import { sendOrderNotification } from '../helpers/notification.js';
import { metrcVendorMerchantAccountSettingModel } from '../models/MetrcVendorMerchantAccount.js';
import { AssignDriverModel } from '../models/AssignDriver.js';
const ObjectId = Obj.Types.ObjectId;

// export const newOrder = async (req, res) => {
// 	try {
// 		const page_size = req.query.per_page ? req.query.per_page : 10;
// 		const page_number = req.query.page_number ? req.query.page_number : 1;
// 		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

// 		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
// 		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

// 		const order = await OrderModel.aggregate([
// 			{
// 				$match: {
// 					$or: [
// 						{ 'customer.firstName': { $regex: keyword, $options: 'i' } },
// 						{ 'customer.lastName': { $regex: keyword, $options: 'i' } },
// 						{ status: { $regex: keyword, $options: 'i' } },
// 						{ totalAmount: { $regex: keyword, $options: 'i' } },
// 						{ 'vendor.dispenseryName': { $regex: keyword, $options: 'i' } }
// 					],
// 					status: 'order_placed',
// 					$or: [{ 'vendor.vendorId': new ObjectId(req.user.id) }, { 'customer.customerId': new ObjectId(req.user.id) }]
// 				}
// 			},
// 			{
// 				$project: {
// 					payment: 0,
// 					products: 0
// 				}
// 			},
// 			{ $limit: limit },
// 			{ $skip: skip },
// 			{ $sort: { _id: -1 } }
// 		]);

// 		let totalDoc = await OrderModel.countDocuments({
// 			status: 'order_placed',
// 			$or: [{ 'vendor.vendorId': new ObjectId(req.user.id) }, { 'customer.customerId': new ObjectId(req.user.id) }]
// 		});

// 		return apiResponse.successResponseWithData(res, 'Order Get Successfully', { order, totalDoc });
// 	} catch (err) {
// 		logger.error(err);
// 		return apiResponse.ErrorResponse(res, err);
// 	}
// };

//new
const findProduct = async (productId) => {
	return (
		(await CannabisProductModel.findOne({ _id: productId })) ||
		(await AccessoriesProductModel.findOne({ _id: productId })) ||
		(await SeedProductModel.findOne({ _id: productId }))
	);
};
export const orderPlacement = async (req, res) => {
	try {
		const {
			vendor,
			products,
			shopCategoryId,
			totalAmount,
			orderType,
			address,
			taxes,
			discount,
			subTotal,
			deliveryFee,
			payment,
			serviceFee,
			coupon,
			tipAmount
		} = req.body;
		let productsData = [];
		for (const item of products) {
			const existProduct = await findProduct(item?.productId);
			if (!existProduct) {
				return res.status(400).json({ success: false, message: 'Product is not found' });
			}
			if (!item?.quantity) {
				return res.status(400).json({ success: false, message: 'Product quantity is not found' });
			}
			const existCategory = await CategoryModel.findOne({ _id: existProduct.category._id, status: 'active' });
			if (!existCategory) {
				return res.status(400).json({ success: false, message: 'Category is not found' });
			}
			if (existProduct.quantity < item.quantity) {
				return res.status(400).json({ success: false, message: `Invalid Quantity for ${existProduct.name}!` });
			}

			const product = {
				productId: existProduct?._id,
				// productType: , // product type can be 'cannabis', 'accessories', 'seeds'
				name: existProduct.name,
				description: existProduct.description,
				categoryId: existProduct.category._id,
				categoryName: existProduct.category.name,
				price: existProduct?.variants[0]?.price,
				quantity: item.quantity,
				variants: {
					variantId: existProduct?.variants[0]?.variantId,
					title: existProduct?.variants[0]?.title,
					sku: existProduct?.variants[0]?.sku,
					price: existProduct?.variants[0]?.price,
					weight: {
						value: existProduct?.variants[0]?.weight?.value,
						unit: existProduct?.variants[0]?.weight?.unit
					},
					barcode: existProduct?.variants[0]?.barcode,
					taxCode: existProduct?.variants[0]?.taxCode
				}
			};
			productsData.push(product);
		}

		const existShopCategory = await ShopCategoryModel.findOne({ _id: shopCategoryId, status: 'active' });
		if (!existShopCategory) {
			return res.status(400).json({ success: false, message: 'Store is not found' });
		}

		if (address?.isSameShippingAndBilling === false) {
			return res.status(400).json({ success: false, message: 'Billing Address is required!' });
		}
		const vendorData = await UserModel.findOne({ _id: new ObjectId(vendor?.vendorId) });
		let metrcLicenseNumber = null;
		if (existShopCategory?.label === 'cannabis') {
			const metrcVendor = await metrcVendorMerchantAccountSettingModel.findOne({ user: vendorData?._id }).select({ licenseNumber: 1 });
			metrcLicenseNumber = metrcVendor?.licenseNumber ? metrcVendor?.licenseNumber : null;
		}

		const customerData = await CustomerModel.findOne({ customer: new ObjectId(req.user.id) });

		const shippingAddress = await AddressModel.findOne({ _id: new ObjectId(address?.shippingAddress) });
		if (payment?.method === 'cod') {
			const insertVal = {
				vendor: {
					vendorId: vendorData?._id,
					fullName: vendorData?.fullName,
					businessName: vendorData?.businessName,
					businessAddress: vendorData?.businessAddress,
					metrcLicenseNumber,
					phone: vendorData?.phone,
					email: vendorData?.email
				},
				customer: {
					customerId: req.user.id,
					fullName: customerData?.customer?.fullName,
					email: customerData?.customer?.email,
					phone: customerData?.customer?.phone,
					verifiedDocumentNumber: customerData?.verifiedDocumentNumber,
					documentType: customerData?.documentType,
					shippingAddress: shippingAddress
				},
				shopCategorylabel: existShopCategory.label,
				products: productsData,
				totalAmount,
				trackingLog: [{ status: 'order_placed', dateAndTime: new Date() }],
				address,
				taxes,
				discount,
				subTotal,
				deliveryFee,
				payment,
				serviceFee,
				orderType,
				driver: null,
				coupon,
				tipAmount,
				status: 'order_placed'
			};
			const order = await new OrderModel(insertVal).save();
			return res.status(201).json({ success: true, message: 'Order Placed Successfully', order });
		} else if (payment.method === 'aeropay') {
			if (!vendor?.vendorId) {
				return res.status(500).json({ success: false, message: 'Vendor id is required.' });
			}
			if (!payment?.bankAccountId) {
				return res.status(500).json({ success: false, message: 'Bank account id is required.' });
			}
			const aeropayTransaction = await createAeropayTransaction(
				existShopCategory?.label,
				vendor?.vendorId,
				req?.user?.id,
				totalAmount,
				payment?.bankAccountId
			);
			const paymentData = {
				method: 'aeropay',
				transaction: aeropayTransaction?._id
			};
			const insertVal = {
				vendor: {
					fullName: vendorData?.fullName,
					vendorId: vendorData?._id,
					businessName: vendorData?.businessName,
					metrcLicenseNumber,
					businessAddress: vendorData?.businessAddress,
					phone: vendorData?.phone,
					email: vendorData?.email
				},
				customer: {
					customerId: req.user.id,
					fullName: customerData?.customer?.fullName,
					email: customerData?.customer?.email,
					phone: customerData?.customer?.phone,
					verifiedDocumentNumber: customerData?.verifiedDocumentNumber,
					documentType: customerData?.documentType,
					shippingAddress: shippingAddress
				},
				shopCategorylabel: existShopCategory.label,
				products: productsData,
				totalAmount,
				trackingLog: [{ status: 'order_placed', dateAndTime: new Date() }],
				address,
				taxes,
				discount,
				subTotal,
				deliveryFee,
				payment: paymentData,
				serviceFee,
				orderType,
				driver: null,
				coupon,
				tipAmount,
				status: 'order_placed'
			};

			const order = await new OrderModel(insertVal).save();
			return res.status(201).json({ success: true, message: 'Order Placed Successfully', order });
		}
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
};
const createAeropayTransaction = async (shopCategoryLabel, vendorId, userId, totalAmount, bankAccountId) => {
	let toAccount;
	if (shopCategoryLabel === 'cannabis') {
		toAccount = await AeroPayMerchantAccountSettingModel.findOne({ type: 'vendor', user: new ObjectId(vendorId) }).select({ merchantId: 1, type: 1 });

		if (!toAccount) {
			throw new Error("We apologize, but you cannot place an order from this store as the vendor's AeroPay account has not been set up.");
		}
	} else {
		toAccount = await AeroPayMerchantAccountSettingModel.findOne({ type: 'vendor', user: new ObjectId(vendorId) }).select({
			merchantId: 1,
			type: 1
		});
		if (!toAccount) {
			toAccount = await AeroPayMerchantAccountSettingModel.findOne({ type: 'admin' }).select({ merchantId: 1, type: 1 });
		}
	}
	// const adminAccount = await AeroPayMerchantAccountSettingModel.findOne({ type: 'admin' }).select({ merchantId: 1 });
	const account = await AeropayUserAccount.findOne({ user: userId, associatedMerchant: toAccount?.user });
	if (!account) {
		throw new Error('Aeropay user account has not setup yet or wrongly synced.');
	}
	const token = await aeroPayTokenGeneration(account?.associatedMerchant?._id, 'userForMerchant', account?.userId);

	const transactionParameter = toAccount.type === 'admin' ? 'transaction' : 'preauthTransaction';
	const options = {
		method: 'POST',
		url: `${process.env.AEROPAY_API_ENDPOINT}/${transactionParameter}`,
		headers: {
			'accept': 'application/json',
			'Content-Type': 'application/json',
			'authorizationToken': `Bearer ${token?.token}`
		},
		data: { amount: totalAmount, merchantId: toAccount?.merchantId, uuid: uuidv4(), bankAccountId: bankAccountId, currency: 'USD' }
	};
	let paymentId = null;
	await axios
		.request(options)
		.then(async (response) => {
			if (!response?.data?.success) {
				throw new Error(response?.data?.error);
			}
			paymentId = await PaymentProcessingModel({
				customer: userId,
				vendor: vendorId,
				transactionData: response?.data,
				amount: totalAmount
			}).save();
		})
		.catch((error) => {
			console.log(error);
			logger.error('error from aeropay', error);
			throw new Error('Unsuccessful Payment!');
		});
	return paymentId;
};
export const capturePayment = async (req, res) => {
	try {
		const { id } = req.params;

		const order = await OrderModel.findOne({ '_id': id, 'payment.method': 'aeropay', 'vendor.vendorId': new ObjectId(req?.user?.id) });
		const token = await aeroPayTokenGeneration(req?.user?.id, 'merchant');

		const options = {
			method: 'POST',
			url: `${process.env.AEROPAY_API_ENDPOINT}/capturePreauthTransaction`,
			headers: {
				'accept': 'application/json',
				'Content-Type': 'application/json',
				'authorizationToken': `Bearer ${token?.token}`
			},
			data: { id: order?.payment?.transaction?.transactionData?.transaction?.id }
		};
		await axios
			.request(options)
			.then(async (response) => {
				if (!response?.data?.success) {
					throw new Error(response?.data?.error);
					// return apiResponse.ErrorResponse(res, response?.data?.error);
				}

				await PaymentProcessingModel.findOneAndUpdate({ _id: order?.payment?.transaction?._id }, { status: 'accept' });
			})
			.catch((error) => {
				logger.error('error from aeropay', error);
				throw new Error(error);
				// return apiResponse.ErrorResponse(res, 'Unsuccessful Payment!');
			});
		return apiResponse.successResponseWithData(res, 'Payment accept successfully');
	} catch (error) {
		logger.error(error.message);
		return apiResponse.ErrorResponse(res, error.message);
	}
};
export const orderHistory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const order = await OrderModel.find({ 'customer.customerId': req?.user?.id }).limit(limit).skip(skip).sort({ createdAt: -1 });

		let totalDoc = await OrderModel.countDocuments({ 'customer.customerId': req?.user?.id });

		return apiResponse.successResponseWithData(res, 'Order Get Successfully', { order, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const orderDetails = async (req, res) => {
	try {
		const { id } = req.params;

		const order = await OrderModel.findOne({ _id: id, $or: [{ 'vendor.vendorId': req.user.id }, { 'customer.customerId': req.user.id }] });
		if (!order) {
			return apiResponse.notFoundResponse(res, 'Order Id is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Order Data Get Successfully', order);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const cancelOrderStatus = async (req, res) => {
	try {
		const { id } = req.params;
		const order = await OrderModel.findOne({ '_id': id, 'customer.customerId': new ObjectId(req.user.id) });

		if (!order) {
			return apiResponse.notFoundResponse(res, 'Order Id is not found!');
		}
		if (order?.status !== 'order_placed') {
			return apiResponse.ErrorResponse(res, 'The order is already confirmed or previously canceled.');
		}
		order.status = 'cancelled';
		order.save();

		return apiResponse.successResponseWithData(res, 'Order Status updated successfully.', order);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAllOrders = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const status = req?.query?.status ? req?.query?.status : '';
		const date = req?.query?.date ? req?.query?.date : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		//can need later
		// {
		// 		$addFields: {
		// 			createdAt: {
		// 				$dateToString: {
		// 					date: '$createdAt',
		// 					format: '%Y-%m-%d'
		// 				}
		// 			}
		// 		}
		// 	},

		const orders = await OrderModel.aggregate([
			{
				$lookup: {
					from: 'users',
					localField: 'id',
					foreignField: 'driver.driverId',
					let: {
						driverId: '$driver.driverId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$driverId'] }, { $eq: ['$role', 'driver'] }] }
							}
						},
						{
							$project: {
								password: 0,
								verification: 0
							}
						}
					],
					as: 'driver'
				}
			},
			{
				$unwind: {
					path: '$driver',
					preserveNullAndEmptyArrays: true
				}
			},
			{ $sort: { createdAt: -1 } },
			{
				$addFields: {
					createdAt: {
						$dateToString: {
							format: '%Y-%m-%d',
							date: '$createdAt'
						}
					}
				}
			},
			{
				$match: {
					$and: [
						{
							$or: [
								{ 'customer.fullName': { $regex: keyword, $options: 'i' } },
								{ status: { $regex: keyword, $options: 'i' } },
								{ totalAmount: { $regex: keyword, $options: 'i' } },
								{ 'vendor.businessName': { $regex: keyword, $options: 'i' } },
								{ _id: { $regex: keyword, $options: 'i' } },
								{ orderType: { $regex: keyword, $options: 'i' } },
								{ 'payment.method': { $regex: keyword, $options: 'i' } },
								{ createdAt: { $regex: keyword, $options: 'i' } }
							],
							status: { $regex: status, $options: 'i' }
						}
					]
				}
			},

			// {
			// 	$project: {
			// 		payment: 0,
			// 		products: 0
			// 	}
			// },

			{
				$facet: {
					order: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Order Get Successfully', {
			orders: orders[0]?.order,
			totalDoc: orders[0]?.totalCount[0]?.count ? orders[0]?.totalCount[0]?.count : 0
		});
		// return apiResponse.successResponseWithData(res, 'Order Get Successfully', { order, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const orderDetailsforAdmin = async (req, res) => {
	try {
		const { id } = req.params;

		const order = await OrderModel.findOne({ _id: id });
		if (!order) {
			return apiResponse.notFoundResponse(res, 'Order Id is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Order Data Get Successfully', order);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const vendorWiseOrderList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const status = req?.query?.status ? req?.query?.status : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const orders = await OrderModel.aggregate([
			// {
			// 	$lookup: {
			// 		from: 'users',
			// 		localField: 'id',
			// 		foreignField: 'driver.driverId',
			// 		let: {
			// 			driverId: '$driver.driverId'
			// 		},
			// 		pipeline: [
			// 			{
			// 				$match: {
			// 					$expr: { $and: [{ $eq: ['$_id', '$$driverId'] }, { $eq: ['$role', 'driver'] }] }
			// 				}
			// 			},
			// 			{
			// 				$project: {
			// 					password: 0,
			// 					verification: 0
			// 				}
			// 			}
			// 		],
			// 		as: 'driver'
			// 	}
			// },
			// {
			// 	$unwind: {
			// 		path: '$driver',
			// 		preserveNullAndEmptyArrays: true
			// 	}
			// },
			{ $sort: { createdAt: -1 } },
			{
				$addFields: {
					createdAt: {
						$dateToString: {
							format: '%Y-%m-%d',
							date: '$createdAt'
						}
					}
				}
			},
			{
				$match: {
					'$or': [
						{ 'customer.fullName': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } },
						{ totalAmount: { $regex: keyword, $options: 'i' } },
						{ 'vendor.businessName': { $regex: keyword, $options: 'i' } },
						{ _id: { $regex: keyword, $options: 'i' } },
						{ orderType: { $regex: keyword, $options: 'i' } },
						{ 'payment.method': { $regex: keyword, $options: 'i' } },
						{ createdAt: { $regex: keyword, $options: 'i' } }
					],
					'status': { $regex: status, $options: 'i' },
					'vendor.vendorId': new ObjectId(req?.user?.vendorId)
				}
			},

			// { $replaceRoot: { newRoot: { $mergeObjects: [{ $arrayElemAt: ['$drivers', 0] }, '$driver'] } } },

			{
				$facet: {
					order: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Order Get Successfully', {
			orders: orders[0]?.order,
			totalDoc: orders[0]?.totalCount[0]?.count ? orders[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateOrderStatus = async (req, res) => {
	try {
		const { id } = req.params;
		const { status } = req.body;
		const order = await OrderModel.findById(id);
		if (!order || !order.vendor.vendorId.equals(new ObjectId(req.user.id))) {
			return apiResponse.notFoundResponse(res, 'Order Id is not found!');
		}
		if (order.status !== 'cancelled') {
			if (order.status === 'order_placed') {
				if (status !== 'confirmed' && status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
				sendOrderNotification(order, status);
			} else if (order.status === 'confirmed') {
				if (status !== 'processing' && status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
				sendOrderNotification(order, status);
			} else if (order.status === 'assign_driver' && status === 'cancelled') {
				await AssignDriverModel.findOneAndUpdate(
					{
						_id: new ObjectId(order?.driver?.assignDriverId),
						vendor: new ObjectId(req?.user?.id)
					},
					{ $set: { status } },
					{ runValidators: true, new: true }
				);
				await UserModel.findOneAndUpdate(
					{ _id: new ObjectId(order?.driver?.driverId), status: 'active', driverStatus: 'busy' },
					{ $set: { driverStatus: 'active' } }
				);
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
			} else if (order.status === 'processing' && status === 'ready_for_pickup') {
				await AssignDriverModel.findOneAndUpdate(
					{
						_id: new ObjectId(order?.driver?.assignDriverId),
						vendor: new ObjectId(req?.user?.id)
					},
					{ $set: { status } },
					{ runValidators: true, new: true }
				);
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
				// sendOrderNotification(order, status);
			} else if (order.status === 'delivered' && order.orderType === 'delivery') {
				if (status !== 'completed' && status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				if (status === 'cancelled') {
					await AssignDriverModel.findOneAndUpdate(
						{
							_id: new ObjectId(order?.driver?.assignDriverId),
							vendor: new ObjectId(req?.user?.id)
						},
						{ $set: { status } },
						{ runValidators: true, new: true }
					);
					await UserModel.findOneAndUpdate(
						{ _id: new ObjectId(order?.driver?.driverId), status: 'active', driverStatus: 'busy' },
						{ $set: { driverStatus: 'active' } }
					);
				}

				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();

				if (status === 'completed') {
					sendOrderNotification(order, status);
				}
			} else if (order.status === 'enroute' && order.orderType === 'delivery') {
				if (status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				await AssignDriverModel.findOneAndUpdate(
					{
						_id: new ObjectId(order?.driver?.assignDriverId),
						vendor: new ObjectId(req?.user?.id)
					},
					{ $set: { status } },
					{ runValidators: true, new: true }
				);
				await UserModel.findOneAndUpdate(
					{ _id: new ObjectId(order?.driver?.driverId), status: 'active', driverStatus: 'busy' },
					{ $set: { driverStatus: 'active' } }
				);
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
			} else if (order.status === 'processing' && order.orderType === 'pickup') {
				if (status !== 'ready_for_pickup' && status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
			} else if (order.status === 'ready_for_pickup' && order.orderType === 'pickup') {
				if (status !== 'completed' && status !== 'cancelled') {
					return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
				}
				order.trackingLog.push({
					status
				});
				order.status = status;
				order.save();
				if (status === 'completed') {
					sendOrderNotification(order, status);
				}
			}
			// if (order.status === 'assign_driver') {
			// 	if (status !== 'delivered' && status !== 'cancelled') {
			// 		return apiResponse.ErrorResponse(res, 'Wrong Order Status!');
			// 	}
			// 	order.status = status;
			// 	order.save();
			// }
			return apiResponse.successResponseWithData(res, 'Order Status updated successfully.', order);
		} else {
		}
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const swapProduct = async (req, res) => {
	try {
		// const { orderId } = req.params;
		const { productId, oldProductId, orderId } = req.body; // `updatedData` will contain new product details.

		// Fetch the existing order
		const existingOrder = await OrderModel.findOne({ _id: orderId });
		if (!existingOrder) {
			return apiResponse.notFoundResponse(res, 'Order not found');
		}

		// Validate new product
		const existProduct = await findProduct(productId);
		if (!existProduct) {
			return apiResponse.ErrorResponse(res, `Product ${productId} not found`);
		}

		const existCategory = await CategoryModel.findOne({ _id: existProduct.category._id, status: 'active' });
		if (!existCategory) {
			return apiResponse.ErrorResponse(res, `Category ${existProduct.category._id} not found`);
		}
		const updates = {
			productId: productId,
			name: existProduct.name,
			description: existProduct.description,
			categoryId: existProduct.category._id,
			categoryName: existProduct.category.name,
			variants: [
				{
					variantId: existProduct.variants[0].variantId,
					title: existProduct.variants[0].title,
					sku: existProduct.variants[0].sku,
					price: existProduct.variants[0].price,
					weight: existProduct.variants[0].weight.value + existProduct.variants[0].weight.unit,
					barcode: existProduct.variants[0].barcode,
					taxCode: existProduct.variants[0].barcode
				}
			]
		};

		const updateQuery = {};
		// Update only the targeted product in the array
		for (const [key, value] of Object.entries(updates)) {
			updateQuery[`products.$[elem].${key}`] = value;
		}

		// Update specific fields for the matched product
		const updatedOrder = await OrderModel.findOneAndUpdate(
			{ '_id': orderId, 'products.productId': oldProductId },
			{ $set: updateQuery },
			{
				arrayFilters: [{ 'elem.productId': oldProductId }], // Matches specific product
				new: true
			}
		);

		if (!updatedOrder) {
			return apiResponse.ErrorResponse(res, 'Product not found in the order');
		}

		return apiResponse.successResponseWithData(res, 'Product updated successfully in the order', {
			order: updatedOrder
		});
	} catch (error) {
		logger.error(error);
		return apiResponse.ErrorResponse(res, error.message);
	}
};
export const removeOrderProduct = async (req, res) => {
	try {
		const { orderId, productIdsToRemove } = req.body;

		if (!orderId || !productIdsToRemove || !Array.isArray(productIdsToRemove)) {
			return apiResponse.ErrorResponse(res, 'Invalid request parameters');
		}

		const order = await OrderModel.findOne({ '_id': orderId, 'vendor.vendorId': req?.user?.id });
		if (!order) {
			return apiResponse.notFoundResponse(res, 'Order is not found.');
		}

		// Filter out products to be removed
		order.products = order.products.filter((product) => !productIdsToRemove.includes(product.productId));
		if (order.products.length === 0) {
			return apiResponse.ErrorResponse(res, 'Removing all products from the order is not allowed.');
		}
		// Recalculate total amount
		const newSubTotal = order.products.reduce(
			(sum, product) => sum + order.deliveryFee + order.serviceFee + order.tipAmount + order.taxes + product.price * product.quantity,
			0
		);
		const totalAmount = newSubTotal - order.discount;

		order.subTotal = newSubTotal;
		order.totalAmount = totalAmount;

		await order.save();

		return apiResponse.successResponseWithData(res, 'Products removed successfully', order);
	} catch (error) {
		logger.error(error);
		return apiResponse.ErrorResponse(res, error.message);
	}
};
export const verifyCustomerIdByDriver = async (req, res) => {
	try {
		const { id } = req.params;
		const { documentFront } = req.body;

		// First get the order
		const order = await OrderModel.findOne({ _id: id }).lean();
		if (!order) {
			return apiResponse.notFoundResponse(res, 'Order not found');
		}

		// Then get the customer using order data
		const customer = await CustomerModel.findOne({ customer: order?.customer?.customerId }).lean();
		if (!customer) {
			return apiResponse.notFoundResponse(res, 'Customer not found');
		}
		if (!customer?.verifiedDocumentNumber) {
			return apiResponse.ErrorResponse(res, 'Customer is not verified');
		}

		if (!documentFront) {
			return apiResponse.ErrorResponse(res, 'No document provided');
		}

		// Initialize S3 client
		const s3 = new S3Client({
			credentials: {
				accessKeyId: process.env.AWS_ACCESS_KEY,
				secretAccessKey: process.env.AWS_SECRET_KEY
			},
			region: process.env.AWS_REGION
		});

		// Parallelize S3 operations if both documents are provided
		const [documentFrontBase64Image] = await Promise.all([documentFront ? getDocumentFromS3(s3, documentFront) : null]);

		const options = {
			method: 'POST',
			headers: {
				'accept': 'application/json',
				'content-type': 'application/json',
				'X-API-KEY': process.env.ID_ANALYZER_API_KEY
			},
			body: JSON.stringify({
				document: documentFrontBase64Image,
				saveFile: false
			})
		};

		const response = await fetch(process.env.ID_ANALYZER_API_ENDPOINT || 'https://api2.idanalyzer.com/quickscan', options);
		const data = await response.json();

		if (!response.ok || !data?.data) {
			throw new Error('ID verification service failed');
		}

		const { age, daysToExpiry, documentNumber, dob } = data.data;

		// Validate document data
		if (!age?.[0]?.value || !daysToExpiry?.[0]?.value || !documentNumber?.[0]?.value || !dob?.[0]?.value) {
			return apiResponse.ErrorResponse(res, 'Invalid document: Missing required fields');
		}

		if (age[0].value < 21) {
			return apiResponse.ErrorResponse(res, 'Age must be 21 or older');
		}
		if (daysToExpiry[0].value <= 0) {
			return apiResponse.ErrorResponse(res, 'Document has expired');
		}
		if (documentNumber[0].value !== customer.verifiedDocumentNumber) {
			return apiResponse.ErrorResponse(res, 'The document does not match the customer ID.');
		}

		// Update order if verification succeeds
		await OrderModel.updateOne({ _id: order._id }, { $set: { scanedIdCard: documentFront, isIDVerified: true } });

		return apiResponse.successResponseWithData(res, 'Customer ID verified successfully', order);
	} catch (error) {
		logger.error(error);
		return apiResponse.ErrorResponse(res, error.message || 'An error occurred during verification');
	}
};
export const CustomerSignatureUploadByDriver = async (req, res) => {
	try {
		const { id } = req.params;
		const { signature } = req.body;

		if (!signature) {
			return apiResponse.badRequestResponse(res, 'Signature is required');
		}

		// Find and update the order in a single operation
		const updatedOrder = await OrderModel.findOneAndUpdate({ _id: id }, { $set: { signature } }, { new: true, lean: true });

		if (!updatedOrder) {
			return apiResponse.notFoundResponse(res, 'Order not found');
		}

		return apiResponse.successResponseWithData(res, 'Customer signature uploaded successfully', updatedOrder);
	} catch (error) {
		logger.error('CustomerSignatureUploadByDriver error:', error);
		return apiResponse.ErrorResponse(res, error.message || 'Failed to upload customer signature');
	}
};

// Helper function to get document from S3
async function getDocumentFromS3(s3Client, key) {
	const response = await s3Client.send(
		new GetObjectCommand({
			Bucket: process.env.AWS_S3_BUCKET,
			Key: key
		})
	);

	const chunks = [];
	for await (const chunk of response.Body) {
		chunks.push(chunk);
	}
	return Buffer.concat(chunks).toString('base64');
}
