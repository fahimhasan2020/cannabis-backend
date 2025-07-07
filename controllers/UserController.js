import { UserModel } from '../models/UserModel.js';
import url from 'url';
import { send } from '../helpers/mailer.js';
import { logger } from '../helpers/logger.js';
import * as apiResponse from '../helpers/apiResponse.js';
import { VendorUserModel } from '../models/VendorUserModel.js';
import { OrderModel } from '../models/OrderModel.js';
import { ProductModel } from '../models/ProductModel.js';
import Obj from 'mongoose';
import { CannabisVendorModel } from '../models/CannabisVendor.js';
import { BrandsVendorModel } from '../models/BrandsVendor.js';
import { CustomerModel } from '../models/Customer.js';
import { PaymentMethodModel } from '../models/PaymentMethodModel.js';
import { DriverModel } from '../models/Driver.js';
import { SmokeVendorModel } from '../models/SmokeVendor.js';
import { AccessoriesVendorModel } from '../models/AccessoriesVendor.js';
import { SeedVendorModel } from '../models/SeedVendor.js';
import { metrcVendorMerchantAccountSettingModel } from '../models/MetrcVendorMerchantAccount.js';
import axios from 'axios';

const ObjectId = Obj.Types.ObjectId;

//new api
// export const vendorMe = async (req, res) => {
// 	try {
// 		let vendor;
// 		if (req?.user?.performingRole === 'cannabis') {
// 			vendor = await UserModel.aggregate([
// 				{
// 					$lookup: {
// 						from: 'cannabisvendors',
// 						let: {
// 							vendorId: '$_id'
// 						},
// 						pipeline: [
// 							{
// 								$match: {
// 									$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
// 								}
// 							},
// 							{
// 								$project: {
// 									vendorId: 0
// 								}
// 							}
// 						],
// 						as: 'vendorId'
// 					}
// 				},
// 				{
// 					$unwind: {
// 						path: '$vendorId',
// 						preserveNullAndEmptyArrays: true
// 					}
// 				},
// 				{
// 					$match: {
// 						_id: new ObjectId(req?.user?.id)
// 					}
// 				},
// 				{
// 					$project: {
// 						verification: 0,
// 						password: 0
// 					}
// 				}
// 			]);
// 		} else if (req?.user?.performingRole === 'brand') {
// 			vendor = await UserModel.aggregate([
// 				{
// 					$lookup: {
// 						from: 'brandsvendors',
// 						let: {
// 							vendorId: '$_id'
// 						},
// 						pipeline: [
// 							{
// 								$match: {
// 									$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
// 								}
// 							},
// 							{
// 								$project: {
// 									vendorId: 0
// 								}
// 							}
// 						],
// 						as: 'vendorId'
// 					}
// 				},

// 				{
// 					$unwind: {
// 						path: '$vendorId',
// 						preserveNullAndEmptyArrays: true
// 					}
// 				},
// 				{
// 					$match: {
// 						_id: new ObjectId(req?.user?.id)
// 					}
// 				},
// 				{
// 					$project: {
// 						verification: 0,
// 						password: 0
// 					}
// 				}
// 			]);
// 		} else if (req?.user?.performingRole === 'accessories') {
// 			vendor = await UserModel.aggregate([
// 				{
// 					$lookup: {
// 						from: 'accessoriesvendors',
// 						let: {
// 							vendorId: '$_id'
// 						},
// 						pipeline: [
// 							{
// 								$match: {
// 									$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
// 								}
// 							},
// 							{
// 								$project: {
// 									vendorId: 0
// 								}
// 							}
// 						],
// 						as: 'vendorId'
// 					}
// 				},

// 				{
// 					$unwind: {
// 						path: '$vendorId',
// 						preserveNullAndEmptyArrays: true
// 					}
// 				},
// 				{
// 					$match: {
// 						_id: new ObjectId(req?.user?.id)
// 					}
// 				},
// 				{
// 					$project: {
// 						verification: 0,
// 						password: 0
// 					}
// 				}
// 			]);
// 		} else if (req?.user?.performingRole === 'smoke') {
// 			vendor = await UserModel.aggregate([
// 				{
// 					$lookup: {
// 						from: 'smokevendors',
// 						let: {
// 							vendorId: '$_id'
// 						},
// 						pipeline: [
// 							{
// 								$match: {
// 									$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
// 								}
// 							},
// 							{
// 								$project: {
// 									vendorId: 0
// 								}
// 							}
// 						],
// 						as: 'vendorId'
// 					}
// 				},

// 				{
// 					$unwind: {
// 						path: '$vendorId',
// 						preserveNullAndEmptyArrays: true
// 					}
// 				},
// 				{
// 					$match: {
// 						_id: new ObjectId(req?.user?.id)
// 					}
// 				},
// 				{
// 					$project: {
// 						verification: 0,
// 						password: 0
// 					}
// 				}
// 			]);
// 		} else if (req?.user?.performingRole === 'seeds') {
// 			vendor = await UserModel.aggregate([
// 				{
// 					$lookup: {
// 						from: 'seedvendors',
// 						let: {
// 							vendorId: '$_id'
// 						},
// 						pipeline: [
// 							{
// 								$match: {
// 									$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
// 								}
// 							},
// 							{
// 								$project: {
// 									vendorId: 0
// 								}
// 							}
// 						],
// 						as: 'vendorId'
// 					}
// 				},
// 				{
// 					$unwind: {
// 						path: '$vendorId',
// 						preserveNullAndEmptyArrays: true
// 					}
// 				},
// 				{
// 					$match: {
// 						_id: new ObjectId(req?.user?.id)
// 					}
// 				},
// 				{
// 					$project: {
// 						verification: 0,
// 						password: 0
// 					}
// 				}
// 			]);
// 		}
// 		if (!vendor) {
// 			return apiResponse.notFoundResponse(res, 'Vendor is not found!');
// 		}
// 		return apiResponse.successResponseWithData(res, 'Vendor Data Get Successfully', vendor[0]);
// 	} catch (err) {
// 		logger.error(err);
// 		return apiResponse.ErrorResponse(res, err);
// 	}
// };

export const vendorMe = async (req, res) => {
	try {
		const roleCollections = {
			cannabis: 'cannabisvendors',
			brand: 'brandsvendors',
			accessories: 'accessoriesvendors',
			smoke: 'smokevendors',
			seeds: 'seedvendors'
		};

		const role = req?.user?.performingRole;
		const collectionName = roleCollections[role];

		if (!collectionName) {
			return apiResponse.notFoundResponse(res, 'Invalid Role!');
		}

		const vendor = await UserModel.aggregate([
			{
				$match: { _id: new ObjectId(req?.user?.id) }
			},
			{
				$lookup: {
					from: collectionName,
					let: { vendorId: '$_id' },
					pipeline: [
						{
							$match: {
								$expr: { $eq: ['$vendorId', '$$vendorId'] }
							}
						},
						{
							$project: { vendorId: 0 }
						}
					],
					as: 'vendorData'
				}
			},
			{
				$unwind: {
					path: '$vendorData',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'shopsubcategories',
					localField: 'shopSubCategory',
					foreignField: '_id',
					as: 'shopSubCategory'
				}
			},
			{
				$unwind: {
					path: '$shopSubCategoryData',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$project: {
					verification: 0,
					password: 0
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Vendor Data Retrieved Successfully', vendor[0] ? vendor[0] : null);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const customerMe = async (req, res) => {
	try {
		const customer = await UserModel.aggregate([
			{
				$lookup: {
					from: 'customers',
					let: {
						customer: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$customer', '$$customer'] }] }
							}
						},
						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								customer: 0,
								governmentIssuedId: 0
							}
						}
					],
					as: 'customer'
				}
			},
			{
				$unwind: {
					path: '$customer',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$match: {
					_id: new ObjectId(req?.user?.id)
				}
			},
			{
				$project: {
					verification: 0,
					password: 0
				}
			}
		]);
		if (!customer) {
			return apiResponse.notFoundResponse(res, 'Customer is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Customer Data Get Successfully', customer[0]);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const myCustomers = async (req, res) => {
	try {
		return apiResponse.successResponse(res, '');
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};
export const driverMe = async (req, res) => {
	try {
		const driver = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driver: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driver'] }] }
							}
						},
						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								driver: 0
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
			{
				$match: {
					_id: new ObjectId(req?.user?.id)
				}
			},
			{
				$project: {
					verification: 0,
					password: 0
				}
			}
		]);
		if (!driver) {
			return apiResponse.notFoundResponse(res, 'Driver is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Driver Data Get Successfully', driver[0]);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const adminMe = async (req, res) => {
	try {
		const admin = await UserModel.findOne({ _id: req?.user?.id, performingRole: 'admin' }).select({ verification: 0 });
		if (!admin) {
			return apiResponse.notFoundResponse(res, 'Admin is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Admin Data Get Successfully', admin);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const customerList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'customers',
					let: {
						customerId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$customer', '$$customerId'] }] }
							}
						},

						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								customer: 0,
								governmentIssuedId: 0
							}
						}
					],

					as: 'customer'
				}
			},
			{
				$unwind: {
					path: '$customer',
					preserveNullAndEmptyArrays: true
				}
			},

			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					},
					dob: {
						$toString: '$dob'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ email: { $regex: keyword, $options: 'i' } },
						{ phone: { $regex: keyword, $options: 'i' } },
						{ licenseNumber: { $regex: keyword, $options: 'i' } },
						{ lastLoginTime: { $regex: keyword, $options: 'i' } },
						{ dob: { $regex: keyword, $options: 'i' } },
						{ phone: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],

					role: { $in: ['customer'] }
				}
			},
			{ $sort: { _id: -1 } },
			{
				$project: {
					verification: 0,
					password: 0
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);
		return apiResponse.successResponseWithData(res, 'User Get Successfully', {
			users: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const vendorList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'cannabisvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'cannabis'
				}
			},
			{
				$unwind: {
					path: '$cannabis',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'brandsvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'brand'
				}
			},
			{
				$unwind: {
					path: '$brand',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'accessoriesvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'accessories'
				}
			},
			{
				$unwind: {
					path: '$accessories',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'smokevendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'smoke'
				}
			},
			{
				$unwind: {
					path: '$smoke',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'seedvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'seed'
				}
			},
			{
				$unwind: {
					path: '$seed',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ businessName: { $regex: keyword, $options: 'i' } },
						{ performingRole: { $regex: keyword, $options: 'i' } },
						{ email: { $regex: keyword, $options: 'i' } },
						{ lastLoginTime: { $regex: keyword, $options: 'i' } },
						{ dob: { $regex: keyword, $options: 'i' } },
						{ phone: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],
					role: { $in: ['cannabis', 'brand', 'accessories', 'seeds', 'smoke'] }
				}
			},

			{ $sort: { _id: -1 } },
			{
				$project: {
					verification: 0,
					password: 0
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);
		return apiResponse.successResponseWithData(res, 'User Get Successfully', {
			vendors: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateCustomerStatus = async (req, res) => {
	try {
		const { id } = req.params;
		const { status } = req.body;
		const updateVal = {
			status
		};
		let customer = await UserModel.findOne({ _id: id, role: 'customer' }).select({
			verification: 0
		});
		if (!customer) {
			return apiResponse.notFoundResponse(res, 'Customer is not found!');
		}
		Object.assign(customer, updateVal);
		customer = await customer.save();

		return apiResponse.successResponseWithData(res, 'Status updated successfully.', customer);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const CustomerEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { payment, preferredDeliverInstruction, marijuanaCardNumber, profilePic, documentFront, documentBack } = req.body;
		const updateVal = {
			payment,
			preferredDeliverInstruction,
			marijuanaCardNumber,
			profilePic,
			documentFront,
			documentBack,
			verifiedDocumentNumber: req?.governmentIssuedId?.documentNumber[0]?.value,
			governmentIssuedId: req?.governmentIssuedId
		};

		let paymentId;
		if (payment) {
			payment.userId = req?.user?.performingRole === 'customer' ? new ObjectId(req?.user?.id) : new ObjectId(id);
			paymentId = await new PaymentMethodModel(payment).save();
			updateVal.payment = paymentId ? paymentId : null;
		}

		// let customer = await CustomerModel.findOne({
		// 	customer: req?.user?.performingRole === 'customer' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		// }).select({
		// 	verification: 0
		// });
		// if (!customer) {
		// 	return apiResponse.notFoundResponse(res, 'Customer is not found!');
		// }
		const customer = await CustomerModel.findOneAndUpdate(
			{ customer: req?.user?.performingRole === 'customer' ? new ObjectId(req?.user?.id) : new ObjectId(id) },
			updateVal,
			{
				runValidators: true,
				new: true
			}
		).select({ verification: 0 });
		if (!customer) {
			return apiResponse.notFoundResponse(res, 'Customer is not found!');
		}
		// Object.assign(customer, updateVal);
		// customer = await customer.save();

		return apiResponse.successResponseWithData(res, 'Customer Profile Update Successfully', customer);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateVendorStatus = async (req, res) => {
	try {
		const { id } = req.params;
		const { status } = req.body;
		const updateVal = {
			status
		};
		if (status === 'deleted' || status === 'banned' || status === 'rejected') {
			const updateVal = {
				status: status
			};
			const order = await OrderModel.find({
				'vendor.vendorId': id,
				'$and': [{ status: { $ne: 'cancelled' } }, { status: { $ne: 'delivered' } }]
			});
			if (order.length > 0) {
				return apiResponse.ErrorResponse(res, 'Order is pending for this vendor, please cancelled or deliver this orders');
			}
			let vendor = await UserModel.findOne({
				_id: new ObjectId(id),
				role: { $in: ['cannabis', 'brand', 'accessories', 'seeds', 'smoke'] }
			}).select({
				verification: 0
			});
			if (!vendor) {
				return apiResponse.notFoundResponse(res, 'Vendor is not found!');
			}
			Object.assign(vendor, updateVal);
			vendor = await vendor.save();
			const updateStatus = {
				status: 'inactive'
			};
			await ProductModel.updateMany({ vendorId: id }, { $set: updateStatus }, { runValidators: true, new: true });
			return apiResponse.successResponseWithData(res, 'Status updated successfully.', vendor);
		}

		let vendor = await UserModel.findOne({ _id: id, role: { $in: ['cannabis', 'brand', 'accessories', 'seeds', 'smoke'] } }).select({
			verification: 0
		});
		if (!vendor) {
			return apiResponse.notFoundResponse(res, 'Vendor is not found!');
		}
		Object.assign(vendor, updateVal);
		vendor = await vendor.save();
		//need to change document_submitted
		if (status === 'active' || status === 'document_submitted') {
			const updateStatus = {
				status: 'active'
			};
			await ProductModel.updateMany({ vendorId: id }, { $set: updateStatus }, { runValidators: true, new: true });
		}
		return apiResponse.successResponseWithData(res, 'Status updated successfully.', vendor);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const userDetails = async (req, res) => {
	try {
		const { id } = req.params;
		if (!ObjectId.isValid(id)) {
			return apiResponse.ErrorResponse(res, 'Invalid Product Id');
		}
		let user = await UserModel.aggregate([
			{
				$lookup: {
					from: 'cannabisvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'cannabis'
				}
			},
			{
				$unwind: {
					path: '$cannabis',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'brandsvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'brand'
				}
			},
			{
				$unwind: {
					path: '$brand',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'accessoriesvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'accessories'
				}
			},
			{
				$unwind: {
					path: '$accessories',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'smokevendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'smoke'
				}
			},
			{
				$unwind: {
					path: '$smoke',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'seedvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'seed'
				}
			},
			{
				$unwind: {
					path: '$seed',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'customers',
					let: {
						customerId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$customer', '$$customerId'] }] }
							}
						},
						{
							$project: {
								customer: 0,
								governmentIssuedId: 0
							}
						}
					],
					as: 'customer'
				}
			},
			{
				$unwind: {
					path: '$customer',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},
						{
							$project: {
								driver: 0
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
			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					}
				}
			},
			{
				$match: {
					_id: new ObjectId(id)
				}
			},

			{
				$project: {
					verification: 0,
					password: 0,
					accessToken: 0
				}
			}
		]);
		if (user[0]?.performingRole === 'cannabis') {
			const isMetrcDataSubmitted = await metrcVendorMerchantAccountSettingModel.findOne({ user: user[0]?._id });
			user[0].isMetrcDataSubmitted = isMetrcDataSubmitted ? true : false;
		} else {
			// its just giving frontend developer request, client told to not doing shopify yet
			user.length > 0 ? (user[0].isShopifySubmitted = false) : null;
		}
		return apiResponse.successResponseWithData(res, 'User Get Successfully', user[0] ? user[0] : null);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const driverDetails = async (req, res) => {
	try {
		const { id } = req.params;
		const user = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},
						{
							$project: {
								driver: 0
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
			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					}
				}
			},
			{
				$match: {
					_id: new ObjectId(id),
					vendorId: new ObjectId(req?.user?.id)
				}
			},

			{
				$project: {
					verification: 0,
					password: 0,
					accessToken: 0
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Driver Get Successfully', user[0] ? user[0] : null);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const storeDetails = async (req, res) => {
	try {
		const { id } = req.params;
		const user = await UserModel.aggregate([
			{
				$lookup: {
					from: 'cannabisvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'cannabis'
				}
			},
			{
				$unwind: {
					path: '$cannabis',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'brandsvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'brand'
				}
			},
			{
				$unwind: {
					path: '$brand',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'accessoriesvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'accessories'
				}
			},
			{
				$unwind: {
					path: '$accessories',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'smokevendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'smoke'
				}
			},
			{
				$unwind: {
					path: '$smoke',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$lookup: {
					from: 'seedvendors',
					let: {
						vendorId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
							}
						},
						{
							$project: {
								vendorId: 0
							}
						}
					],
					as: 'seed'
				}
			},
			{
				$unwind: {
					path: '$seed',
					preserveNullAndEmptyArrays: true
				}
			},
			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					}
				}
			},
			{
				$match: {
					_id: new ObjectId(id)
				}
			},

			{
				$project: {
					verification: 0,
					password: 0,
					accessToken: 0
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'User Get Successfully', user[0] ? user[0] : null);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const brandEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { businessName, licenseNumber, taxIdNumber, dob, businessAddress, contactPerson, businessPhone, operationalHours } = req.body;
		const updateVal = {
			businessName,
			licenseNumber,
			taxIdNumber,
			dob,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours
		};

		let brand = await BrandsVendorModel.findOne({
			vendorId: req?.user?.performingRole === 'brand' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!brand) {
			return apiResponse.notFoundResponse(res, 'Brand User is not found!');
		}
		Object.assign(brand, updateVal);
		brand = await brand.save();

		return apiResponse.successResponseWithData(res, 'Brand Profile Update Successfully', brand);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const cannabisEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { businessName, licenseNumber, dob, taxIdNumber, businessAddress, contactPerson, businessPhone, operationalHours, deliveryHours, website } =
			req.body;
		const updateVal = {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			dob,
			businessPhone,
			operationalHours,
			deliveryHours,
			websiteUrl: website
		};

		let cannabis = await CannabisVendorModel.findOne({
			vendorId: req?.user?.performingRole === 'cannabis' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!cannabis) {
			return apiResponse.notFoundResponse(res, 'Cannabis User is not found!');
		}
		Object.assign(cannabis, updateVal);
		cannabis = await cannabis.save();

		return apiResponse.successResponseWithData(res, 'Cannabis Profile Update Successfully', cannabis);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const accessoriesEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours,
			dob,
			deliveryHours,
			// shippingInfo,
			website
		} = req.body;
		const updateVal = {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			dob,
			businessPhone,
			operationalHours,
			deliveryHours,
			// shippingInfo,
			websiteUrl: website
		};

		let accessories = await AccessoriesVendorModel.findOne({
			vendorId: req?.user?.performingRole === 'accessories' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!accessories) {
			return apiResponse.notFoundResponse(res, 'Accessories User is not found!');
		}
		Object.assign(accessories, updateVal);
		accessories = await accessories.save();

		return apiResponse.successResponseWithData(res, 'Accessories Profile Update Successfully', accessories);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const smokeEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours,
			deliveryHours,
			// shippingInfo,
			website
		} = req.body;
		const updateVal = {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours,
			deliveryHours,
			// shippingInfo,
			websiteUrl: website
		};

		let smoke = await SmokeVendorModel.findOne({
			vendorId: req?.user?.performingRole === 'smoke' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!smoke) {
			return apiResponse.notFoundResponse(res, 'Smoke Shop is not found!');
		}
		Object.assign(smoke, updateVal);
		smoke = await smoke.save();

		return apiResponse.successResponseWithData(res, 'Smoke Profile Update Successfully', smoke);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const seedEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { businessName, licenseNumber, taxIdNumber, businessAddress, dob, contactPerson, businessPhone, operationalHours, website } = req.body;
		const updateVal = {
			businessName,
			licenseNumber,
			taxIdNumber,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours,
			dob,
			// shippingInfo,
			websiteUrl: website
		};

		let seed = await SeedVendorModel.findOne({
			vendorId: req?.user?.performingRole === 'seeds' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!seed) {
			return apiResponse.notFoundResponse(res, 'Seed Shop is not found!');
		}
		Object.assign(seed, updateVal);
		seed = await seed.save();

		return apiResponse.successResponseWithData(res, 'Seed Profile Update Successfully', seed);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

// Helper function to make batch requests to Google Maps API
const MAX_DESTINATIONS = 25; // Google Maps API limit for destinations

// Helper function to make batch requests to Google Maps API
const getDistanceMatrix = async (origins, destinations) => {
	const haversineDistance = (lat1, lon1, lat2, lon2) => {
		const toRad = (value) => (value * Math.PI) / 180;
		const R = 6371; // Radius of the Earth in km
		const dLat = toRad(lat2 - lat1);
		const dLon = toRad(lon2 - lon1);
		const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
		const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
		return R * c * 1000; // Convert km to meters
	};

	const [origLat, origLon] = origins.split(',').map(Number);
	const destinationCoords = destinations.split('|').map((dest) => dest.split(',').map(Number));

	const results = {
		rows: [
			{
				elements: destinationCoords.map(([destLat, destLon]) => ({
					distance: { value: haversineDistance(origLat, origLon, destLat, destLon) },
					status: 'OK'
				}))
			}
		],
		status: 'OK'
	};

	return results;
};

export const activeCannabisStoreList = async (req, res) => {
	try {
		const { latitude, longitude, distance } = req.body;

		if (!latitude || !longitude || !distance) {
			return apiResponse.ErrorResponse(res, 'Latitude, longitude, and distance are required.');
		}
		// Convert the distance from miles to meters
		const maxDistanceInMeters = distance * 1609.34; // 1 mile = 1609.34 meters

		// Fetch all vendors from the database
		// it will remove from here
		// let vendors = await CannabisVendorModel.find({
		// 	// Optionally, include conditions like active status here
		// }).select({
		// 	vendorId: 1,
		// 	operationalHours: 1,
		// 	_id: 0
		// });
		// to there
		let vendors = await CannabisVendorModel.aggregate([
			{
				$lookup: {
					from: 'users', // The collection name for UserModel
					localField: 'vendorId',
					foreignField: '_id',
					as: 'vendorId'
				}
			},
			{ $unwind: '$vendorId' },
			{ $match: { 'vendorId.status': 'active' } },
			{
				$project: {
					vendorId: 1,
					operationalHours: 1,
					_id: 0
				}
			}
		]);

		// Return if no vendors are found
		if (!vendors.length) {
			return apiResponse.successResponseWithData(res, 'No stores found.', []);
		}

		// Origin is the user's location
		const origin = `${latitude},${longitude}`;

		// Group vendors into batches of 25 or fewer destinations
		const batches = [];
		for (let i = 0; i < vendors.length; i += MAX_DESTINATIONS) {
			batches.push(vendors.slice(i, i + MAX_DESTINATIONS));
		}

		// Collect all vendor distances from each batch
		let allDistances = [];
		for (const batch of batches) {
			const destinations = batch
				.map((vendor) => {
					const { latitude, longitude } = vendor?.vendorId?.businessAddress?.google;
					return `${latitude},${longitude}`;
				})
				.join('|');

			const data = await getDistanceMatrix(origin, destinations);

			allDistances.push(data);
		}

		// Now process the distances to filter the nearest stores
		const nearbyStores = [];
		let index = 0;
		for (const batch of batches) {
			const data = allDistances.shift(); // Take the next batch's response

			// Filter vendors in this batch based on distance
			batch.forEach((vendor, batchIndex) => {
				const distanceValue = data.rows[0].elements[batchIndex].distance.value; // Distance in meters

				if (distanceValue <= maxDistanceInMeters && vendor.vendorId.status === 'active') {
					// Compare with the max distance in meters
					nearbyStores.push({
						vendorId: {
							_id: vendor.vendorId._id,
							fullName: vendor.vendorId.fullName,
							email: vendor.vendorId.email,
							phone: vendor.vendorId.phone,
							status: vendor.vendorId.status,
							businessName: vendor.vendorId.businessName,
							businessAddress: vendor.vendorId.businessAddress
						},
						operationalHours: vendor.operationalHours,
						distance: (distanceValue / 1609.34).toFixed(2) // Convert to miles and round to 2 decimals
					});
				}
			});
		}

		// Sort by distance and pick the nearest 5 vendors
		nearbyStores.sort((a, b) => a.distance - b.distance);
		const nearest5Stores = nearbyStores.slice(0, 5);

		return apiResponse.successResponseWithData(res, 'Stores Get Successfully', nearest5Stores);
	} catch (err) {
		console.log(err);
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'Error fetching nearby stores.');
	}
};

export const activeAccessoriesStoreList = async (req, res) => {
	try {
		const { latitude, longitude, distance } = req.body;

		if (!latitude || !longitude || !distance) {
			return apiResponse.ErrorResponse(res, 'Latitude, longitude, and distance are required.');
		}

		const maxDistanceInMeters = distance * 1609.34;
		const origin = `${latitude},${longitude}`;

		// Fetch all vendors
		// let vendors = await AccessoriesVendorModel.find({
		// 	// 'vendorId.status': 'active'
		// })
		// 	.populate({
		// 		path: 'vendorId',
		// 		select: 'fullName email phone status businessName businessAddress storeType'
		// 	})
		// 	.select({
		// 		vendorId: 1,
		// 		operationalHours: 1,
		// 		storeType: 1,
		// 		_id: 0
		// 	});
		let vendors = await AccessoriesVendorModel.aggregate([
			{
				$lookup: {
					from: 'users', // The collection name for UserModel
					localField: 'vendorId',
					foreignField: '_id',
					as: 'vendorId'
				}
			},
			{ $unwind: '$vendorId' },
			{ $match: { 'vendorId.status': 'active' } },
			{
				$project: {
					vendorId: 1,
					operationalHours: 1,
					_id: 0
				}
			}
		]);

		if (!vendors.length) {
			return apiResponse.successResponseWithData(res, 'No stores found.', []);
		}

		// Separate vendors by store type
		const hybridVendors = vendors.filter((v) => v.vendorId?.storeType === 'hybrid');
		const localVendors = vendors.filter((v) => v.vendorId?.storeType === 'local');
		const onlineVendors = vendors.filter((v) => v.vendorId?.storeType === 'online');

		const localHybridVendors = [...localVendors, ...hybridVendors];

		// === Handle Distance Filtering for local/hybrid stores ===
		const batches = [];
		for (let i = 0; i < localHybridVendors.length; i += MAX_DESTINATIONS) {
			batches.push(localHybridVendors.slice(i, i + MAX_DESTINATIONS));
		}

		let allDistances = [];
		for (const batch of batches) {
			const destinations = batch
				.map((vendor) => {
					const coords = vendor?.vendorId?.businessAddress?.google;
					return coords?.latitude && coords?.longitude ? `${coords.latitude},${coords.longitude}` : '';
				})
				.filter(Boolean)
				.join('|');

			const data = await getDistanceMatrix(origin, destinations);
			allDistances.push(data);
		}

		const nearbyStores = [];
		for (const batch of batches) {
			const data = allDistances.shift();

			batch.forEach((vendor, i) => {
				const distanceValue = data.rows[0].elements[i]?.distance?.value;

				if (distanceValue <= maxDistanceInMeters) {
					nearbyStores.push({
						vendorId: {
							_id: vendor.vendorId._id,
							fullName: vendor.vendorId.fullName,
							email: vendor.vendorId.email,
							phone: vendor.vendorId.phone,
							status: vendor.vendorId.status,
							businessName: vendor.vendorId.businessName,
							businessAddress: vendor.vendorId.businessAddress
						},
						operationalHours: vendor.operationalHours,
						storeType: vendor?.vendorId?.storeType,
						distance: parseFloat((distanceValue / 1609.34).toFixed(2)) // in miles
					});
				}
			});
		}

		// Sort by distance
		nearbyStores.sort((a, b) => a.distance - b.distance);

		const resultStores = [...nearbyStores];

		// === Remove duplicates from fallback vendors ===
		const nearbyVendorIds = new Set(nearbyStores.map((s) => String(s.vendorId._id)));

		const hybridFallback = hybridVendors.filter((v) => !nearbyVendorIds.has(String(v.vendorId._id)));

		const onlineFallback = onlineVendors.filter((v) => !nearbyVendorIds.has(String(v.vendorId._id)));

		const fallbackStores = [...hybridFallback, ...onlineFallback].sort((a, b) => {
			const nameA = a.vendorId?.businessName?.toLowerCase() || '';
			const nameB = b.vendorId?.businessName?.toLowerCase() || '';
			return nameA.localeCompare(nameB);
		});

		// === Add fallback stores if fewer than 10 ===
		if (resultStores.length < 10) {
			const remainingSlots = 10 - resultStores.length;

			const fallbackData = fallbackStores.slice(0, remainingSlots).map((vendor) => ({
				vendorId: {
					_id: vendor.vendorId._id,
					fullName: vendor.vendorId.fullName,
					email: vendor.vendorId.email,
					phone: vendor.vendorId.phone,
					status: vendor.vendorId.status,
					businessName: vendor.vendorId.businessName,
					businessAddress: vendor.vendorId.businessAddress
				},
				operationalHours: vendor.operationalHours,
				storeType: vendor?.vendorId?.storeType,
				distance: null // fallback stores don't use distance
			}));

			resultStores.push(...fallbackData);
		}

		// Only return max 10
		const finalStores = resultStores.slice(0, 10);

		return apiResponse.successResponseWithData(res, 'Stores Get Successfully', finalStores);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'Error fetching nearby stores.');
	}
};

export const activeSeedStoreList = async (req, res) => {
	try {
		const { latitude, longitude, distance } = req.body;

		if (!latitude || !longitude || !distance) {
			return apiResponse.ErrorResponse(res, 'Latitude, longitude, and distance are required.');
		}

		const maxDistanceInMeters = distance * 1609.34;
		const origin = `${latitude},${longitude}`;

		// Fetch all vendors
		// let vendors = await SeedVendorModel.find({
		// 	// 'vendorId.status': 'active'
		// })
		// 	.populate({
		// 		path: 'vendorId',
		// 		select: 'fullName email phone status businessName businessAddress storeType'
		// 	})
		// 	.select({
		// 		vendorId: 1,
		// 		operationalHours: 1,
		// 		storeType: 1,
		// 		_id: 0
		// 	});
		let vendors = await SeedVendorModel.aggregate([
			{
				$lookup: {
					from: 'users', // The collection name for UserModel
					localField: 'vendorId',
					foreignField: '_id',
					as: 'vendorId'
				}
			},
			{ $unwind: '$vendorId' },
			{ $match: { 'vendorId.status': 'active' } },
			{
				$project: {
					vendorId: 1,
					operationalHours: 1,
					_id: 0
				}
			}
		]);
		if (!vendors.length) {
			return apiResponse.successResponseWithData(res, 'No stores found.', []);
		}

		// Separate vendors by store type
		const hybridVendors = vendors.filter((v) => v.vendorId?.storeType === 'hybrid');
		const localVendors = vendors.filter((v) => v.vendorId?.storeType === 'local');
		const onlineVendors = vendors.filter((v) => v.vendorId?.storeType === 'online');

		const localHybridVendors = [...localVendors, ...hybridVendors];

		// === Handle Distance Filtering for local/hybrid stores ===
		const batches = [];
		for (let i = 0; i < localHybridVendors.length; i += MAX_DESTINATIONS) {
			batches.push(localHybridVendors.slice(i, i + MAX_DESTINATIONS));
		}

		let allDistances = [];
		for (const batch of batches) {
			const destinations = batch
				.map((vendor) => {
					const coords = vendor?.vendorId?.businessAddress?.google;
					return coords?.latitude && coords?.longitude ? `${coords.latitude},${coords.longitude}` : '';
				})
				.filter(Boolean)
				.join('|');

			const data = await getDistanceMatrix(origin, destinations);
			allDistances.push(data);
		}

		const nearbyStores = [];
		for (const batch of batches) {
			const data = allDistances.shift();

			batch.forEach((vendor, i) => {
				const distanceValue = data.rows[0].elements[i]?.distance?.value;

				if (distanceValue <= maxDistanceInMeters) {
					nearbyStores.push({
						vendorId: {
							_id: vendor.vendorId._id,
							fullName: vendor.vendorId.fullName,
							email: vendor.vendorId.email,
							phone: vendor.vendorId.phone,
							status: vendor.vendorId.status,
							businessName: vendor.vendorId.businessName,
							businessAddress: vendor.vendorId.businessAddress
						},
						operationalHours: vendor.operationalHours,
						storeType: vendor?.vendorId?.storeType,
						distance: parseFloat((distanceValue / 1609.34).toFixed(2)) // in miles
					});
				}
			});
		}

		// Sort by distance
		nearbyStores.sort((a, b) => a.distance - b.distance);

		const resultStores = [...nearbyStores];

		// === Remove duplicates from fallback vendors ===
		const nearbyVendorIds = new Set(nearbyStores.map((s) => String(s.vendorId._id)));

		const hybridFallback = hybridVendors.filter((v) => !nearbyVendorIds.has(String(v.vendorId._id)));

		const onlineFallback = onlineVendors.filter((v) => !nearbyVendorIds.has(String(v.vendorId._id)));

		const fallbackStores = [...hybridFallback, ...onlineFallback].sort((a, b) => {
			const nameA = a.vendorId?.businessName?.toLowerCase() || '';
			const nameB = b.vendorId?.businessName?.toLowerCase() || '';
			return nameA.localeCompare(nameB);
		});

		// === Add fallback stores if fewer than 10 ===
		if (resultStores.length < 10) {
			const remainingSlots = 10 - resultStores.length;

			const fallbackData = fallbackStores.slice(0, remainingSlots).map((vendor) => ({
				vendorId: {
					_id: vendor.vendorId._id,
					fullName: vendor.vendorId.fullName,
					email: vendor.vendorId.email,
					phone: vendor.vendorId.phone,
					status: vendor.vendorId.status,
					businessName: vendor.vendorId.businessName,
					businessAddress: vendor.vendorId.businessAddress
				},
				operationalHours: vendor.operationalHours,
				storeType: vendor?.vendorId?.storeType,
				distance: null // fallback stores don't use distance
			}));

			resultStores.push(...fallbackData);
		}

		// Only return max 10
		const finalStores = resultStores.slice(0, 10);

		return apiResponse.successResponseWithData(res, 'Stores Get Successfully', finalStores);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'Error fetching nearby stores.');
	}
};
export const DriverEditProfile = async (req, res) => {
	try {
		const {
			payment,
			dob: dob,
			drivingLicenseNumber,
			licensePlateNumber,
			proofOfInsurance,
			proofOfVehicle,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleManufacturer,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		} = req.body;
		const { id } = req.params;
		const updateVal = {
			drivingLicenseNumber,
			licensePlateNumber,
			dob,
			proofOfInsurance,
			proofOfVehicle,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleManufacturer,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		};
		let paymentId;
		if (payment) {
			payment.userId = req?.user?.performingRole === 'driver' ? new ObjectId(req?.user?.id) : new ObjectId(id);
			paymentId = await new PaymentMethodModel(payment).save();
			updateVal.payment = paymentId ? paymentId : null;
		}
		let driver = await DriverModel.findOne({
			driver: req?.user?.performingRole === 'driver' ? new ObjectId(req?.user?.id) : new ObjectId(id)
		}).select({
			verification: 0
		});
		if (!driver) {
			return apiResponse.notFoundResponse(res, 'Driver is not found!');
		}
		updateVal.payment = paymentId ? paymentId : null;
		Object.assign(driver, updateVal);
		driver = await driver.save();

		return apiResponse.successResponseWithData(res, 'Driver information updated successfully', driver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateDriverStatus = async (req, res) => {
	try {
		const { id } = req.params;
		const { status } = req.body;
		const updateVal = {
			status
		};
		let driver = await UserModel.findOne({ _id: id, performingRole: 'driver' });
		if (req?.user?.performingRole === 'cannabis' && driver.vendorId === req?.user?.id) {
			return apiResponse.ErrorResponse(res, 'You are not authorized to change the status of this vendor.');
		} else if (req?.user?.performingRole === 'accessories' && driver.vendorId === req?.user?.id) {
			return apiResponse.ErrorResponse(res, 'You are not authorized to change the status of this vendor.');
		}
		if (!driver) {
			return apiResponse.notFoundResponse(res, 'Driver is not found!');
		}
		Object.assign(driver, updateVal);
		driver = await driver.save();

		return apiResponse.successResponseWithData(res, 'Status updated successfully.');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const changeDriverStatus = async (req, res) => {
	try {
		const { status } = req.body;
		const updateVal = {
			driverStatus: status
		};
		let driver = await UserModel.findOne({ _id: req?.user?.id, performingRole: 'driver' });
		if (!driver) {
			return apiResponse.notFoundResponse(res, 'Driver is not found!');
		}
		Object.assign(driver, updateVal);
		driver = await driver.save();

		return apiResponse.successResponseWithData(res, 'Status updated successfully.', driver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const driverList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},

						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								driver: 0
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

			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					},
					dob: {
						$toString: '$dob'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ email: { $regex: keyword, $options: 'i' } },
						{ lastLoginTime: { $regex: keyword, $options: 'i' } },
						{ dob: { $regex: keyword, $options: 'i' } },
						{ phone: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],
					role: { $in: ['driver'] }
				}
			},
			{ $sort: { _id: -1 } },
			{
				$project: {
					verification: 0,
					password: 0
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'User Get Successfully', {
			drivers: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAllDriverByVendor = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},

						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								driver: 0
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

			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					},
					dob: {
						$toString: '$dob'
					},
					totalDeliver: {
						$toString: '$totalDeliver'
					},
					todayDeliver: {
						$toString: '$todayDeliver'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ todayDeliver: { $regex: keyword, $options: 'i' } },
						{ totalDeliver: { $regex: keyword, $options: 'i' } },
						{ driverStatus: { $regex: keyword, $options: 'i' } }
					],
					vendorId: new ObjectId(req?.user?.id),
					role: { $in: ['driver'] }
				}
			},
			{ $sort: { _id: -1 } },
			{
				$project: {
					fullName: 1,
					todayDeliver: 1,
					totalDeliver: 1,
					driverStatus: 1,
					status: 1
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Driver Get Successfully', {
			drivers: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAvailableDriverByVendor = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},

						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								driver: 0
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

			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					},
					dob: {
						$toString: '$dob'
					},
					totalDeliver: {
						$toString: '$totalDeliver'
					},
					todayDeliver: {
						$toString: '$todayDeliver'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ todayDeliver: { $regex: keyword, $options: 'i' } },
						{ totalDeliver: { $regex: keyword, $options: 'i' } },
						{ driverStatus: { $regex: keyword, $options: 'i' } }
					],
					vendorId: new ObjectId(req?.user?.id),
					driverStatus: 'active',
					status: 'active',
					role: { $in: ['driver'] }
				}
			},
			{ $sort: { _id: -1 } },
			{
				$project: {
					fullName: 1,
					todayDeliver: 1,
					totalDeliver: 1,
					driverStatus: 1,
					status: 1
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Driver Get Successfully', {
			drivers: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const freelancerDriverList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const users = await UserModel.aggregate([
			{
				$lookup: {
					from: 'drivers',
					let: {
						driverId: '$_id'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$driver', '$$driverId'] }] }
							}
						},

						{
							$lookup: {
								from: 'paymentmethods',
								let: {
									paymentId: '$payment'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$paymentId'] }] }
										}
									}
								],
								as: 'payment'
							}
						},
						{
							$unwind: {
								path: '$payment',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$project: {
								driver: 0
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

			{
				$addFields: {
					lastLoginTime: {
						$toString: '$lastLoginTime'
					},
					dob: {
						$toString: '$dob'
					},
					totalDeliver: {
						$toString: '$totalDeliver'
					},
					todayDeliver: {
						$toString: '$todayDeliver'
					}
				}
			},
			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ todayDeliver: { $regex: keyword, $options: 'i' } },
						{ totalDeliver: { $regex: keyword, $options: 'i' } },
						{ driverStatus: { $regex: keyword, $options: 'i' } }
					],
					vendorId: null,
					role: { $in: ['driver'] },
					status: 'active'
				}
			},
			{ $sort: { _id: -1 } },
			{
				$project: {
					fullName: 1,
					todayDeliver: 1,
					totalDeliver: 1,
					driverStatus: 1
				}
			},
			{
				$facet: {
					user: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'User Get Successfully', {
			drivers: users[0]?.user,
			totalDoc: users[0]?.totalCount[0]?.count ? users[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const userEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { fullName, phone, role, address } = req.body;
		const updateVal = { fullName, phone, role, performingRole: role, address };

		let user = await UserModel.findOne({
			_id: req?.user?.performingRole === 'admin' ? new ObjectId(id) : new ObjectId(req?.user?.id)
		}).select({
			verification: 0,
			password: 0
		});
		if (!user) {
			return apiResponse.notFoundResponse(res, 'User is not found!');
		}
		Object.assign(user, updateVal);
		user = await user.save();

		return apiResponse.successResponseWithData(res, 'Profile updated successfully!', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const vendorUserEditProfile = async (req, res) => {
	try {
		const { id } = req.params;
		const { fullName, phone, businessName, shopSubCategory, businessAddress, storeType, role } = req.body;
		const updateVal = { fullName, phone, businessName, shopSubCategory, businessAddress, storeType, role, performingRole: role };

		let user = await UserModel.findOne({
			_id: req?.user?.performingRole === 'admin' ? new ObjectId(id) : new ObjectId(req?.user?.id)
		}).select({
			verification: 0,
			password: 0
		});
		if (!user) {
			return apiResponse.notFoundResponse(res, 'User is not found!');
		}
		Object.assign(user, updateVal);
		user = await user.save();

		return apiResponse.successResponseWithData(res, 'Profile updated successfully!', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const inHouseDriverProfileUpdateByVendor = async (req, res) => {
	try {
		const { id } = req.params;
		const { fullName, phone, role, address } = req.body;
		const updateVal = { fullName, phone, role, performingRole: role, address };

		let user = await UserModel.findOne({
			_id: new ObjectId(id),
			vendorId: new ObjectId(req?.user?.id)
		}).select({
			verification: 0,
			password: 0,
			termsAndCondition: 0
		});
		if (!user) {
			return apiResponse.notFoundResponse(res, 'User is not found!');
		}
		Object.assign(user, updateVal);
		user = await user.save();

		return apiResponse.successResponseWithData(res, 'Profile updated successfully!', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const driverEditProfileSecondStep = async (req, res) => {
	try {
		const {
			// payment,
			dob: dob,
			drivingLicenseNumber,
			licensePlateNumber,
			proofOfInsurance,
			proofOfVehicle,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleManufacturer,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		} = req.body;
		const { id } = req.params;
		const updateVal = {
			drivingLicenseNumber,
			licensePlateNumber,
			dob,
			proofOfInsurance,
			proofOfVehicle,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleManufacturer,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		};
		// let paymentId;
		// if (payment) {
		// 	payment.userId = req?.user?.performingRole === 'driver' ? new ObjectId(req?.user?.id) : new ObjectId(id);
		// 	paymentId = await new PaymentMethodModel(payment).save();
		// 	updateVal.payment = paymentId ? paymentId : null;
		// }

		await UserModel.findOneAndUpdate({ _id: new ObjectId(id) }, { $set: { status: 'active' } });
		const driver = await DriverModel.findOneAndUpdate(
			{ driver: new ObjectId(id) }, // filter
			{ $setOnInsert: updateVal }, // only set on insert (to create if not found)
			{
				new: true, // return the new (inserted or updated) document
				upsert: true, // create if not found
				runValidators: true
			}
		);

		// let driver = await DriverModel.findOne({
		// 	driver: new ObjectId(id)
		// }).select({
		// 	verification: 0
		// });
		// if (!driver && driver?.vendorId === new ObjectId(req?.user?.id)) {
		// 	return apiResponse.notFoundResponse(res, 'Driver is not found!');
		// }
		// updateVal.payment = paymentId ? paymentId : null;
		// Object.assign(driver, updateVal);
		// driver = await driver.save();

		return apiResponse.successResponseWithData(res, 'Driver information updated successfully', driver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
function generateRandomPassword(length) {
	if (length < 4) {
		throw new Error('Password length must be at least 4 to include all character types.');
	}

	const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
	const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	const numbers = '0123456789';
	const specialCharacters = '@#$&';

	const allCharacters = lowerCase + upperCase + numbers + specialCharacters;

	// Ensure the password includes at least one character of each type
	const getRandomChar = (chars) => chars[Math.floor(Math.random() * chars.length)];

	const password = [getRandomChar(lowerCase), getRandomChar(upperCase), getRandomChar(numbers), getRandomChar(specialCharacters)];

	// Fill the rest of the password with random characters
	for (let i = 4; i < length; i++) {
		password.push(getRandomChar(allCharacters));
	}

	// Shuffle the password array to ensure randomness
	for (let i = password.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[password[i], password[j]] = [password[j], password[i]];
	}

	return password.join('');
}
export const addUser = async (req, res) => {
	try {
		const { fullName, phone, email, dob, role, address } = req.body;
		const password = generateRandomPassword(8);

		const insertVal = {
			fullName,
			phone,
			email,
			password,
			role,
			status: 'email_verified',
			performingRole: role,
			address,
			isChangePasswordRequired: true
		};
		const user = await new UserModel(insertVal).save();
		const data = {
			_id: user._id,
			fullName,
			phone,
			email,
			role: user.role,
			address,
			status: user.status,
			performingRole: role,
			password
		};
		if (role === 'driver') {
			await send('temporary-credential-for-driver.html', email, {
				subject: 'Temporary Account Login Details',
				user: { firstName: fullName },
				siteName: process.env.SITENAME,
				email: email,
				password: password
			});
		} else {
			await send('temporary-credential.html', email, {
				subject: 'Temporary Account Login Details',
				emailVerifyLink: process.env.VENDOR_BASE_URL,
				user: { firstName: fullName },
				siteName: process.env.SITENAME,
				email: email,
				password: password
			});
		}

		return apiResponse.successResponseWithData(res, 'Account has been created', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const addVendorUser = async (req, res) => {
	try {
		const { fullName, phone, email, businessName, shopSubCategory, businessAddress, role, storeType } = req.body;
		const password = generateRandomPassword(8);

		const insertVal = {
			fullName,
			phone,
			businessName,
			businessAddress,
			storeType,
			email,
			password,
			shopSubCategory,
			role,
			status: 'approved',
			performingRole: role,
			isChangePasswordRequired: true
		};
		const user = await new UserModel(insertVal).save();
		const data = {
			_id: user._id,
			fullName,
			phone,
			businessName,
			businessAddress,
			shopSubCategory: user.shopSubCategory,
			email,
			role: user.role,
			status: user.status,
			performingRole: role,
			password
		};
		if (role === 'driver') {
			await send('temporary-credential-for-driver.html', email, {
				subject: 'Temporary Account Login Details',
				user: { firstName: fullName },
				siteName: process.env.SITENAME,
				email: email,
				password: password
			});
		} else {
			await send('temporary-credential.html', email, {
				subject: 'Temporary Account Login Details',
				emailVerifyLink: process.env.VENDOR_BASE_URL,
				user: { firstName: fullName },
				siteName: process.env.SITENAME,
				email: email,
				password: password
			});
		}

		return apiResponse.successResponseWithData(res, 'Account has been created', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getVendorByShopCategoryLabel = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const shopCategoryLabel = req?.query?.shopCategoryLabel ? req?.query?.shopCategoryLabel : '';
		let vendors = {};
		let totalDoc = 0;
		if (shopCategoryLabel === 'seeds') {
			vendors = await SeedVendorModel.find(
				{
					$or: [{ businessName: { $regex: keyword, $options: 'i' } }]
				},
				{ businessName: 1, _id: '$vendorId', vendorId: 0 }
			)
				.limit(limit)
				.skip(skip)
				.sort({ id: -1 });
			totalDoc = await SeedVendorModel.countDocuments({ $or: [{ businessName: { $regex: keyword, $options: 'i' } }] });
		} else if (shopCategoryLabel === 'cannabis') {
			vendors = await CannabisVendorModel.find(
				{
					$or: [{ businessName: { $regex: keyword, $options: 'i' } }]
				},
				{ businessName: 1, _id: '$vendorId', vendorId: 0 }
			)
				.limit(limit)
				.skip(skip)
				.sort({ id: -1 });
			totalDoc = await CannabisVendorModel.countDocuments({ $or: [{ businessName: { $regex: keyword, $options: 'i' } }] });
		} else if (shopCategoryLabel === 'accessories') {
			vendors = await AccessoriesVendorModel.find(
				{
					$or: [{ businessName: { $regex: keyword, $options: 'i' } }]
				},
				{ businessName: 1, _id: '$vendorId', vendorId: 0 }
			)
				.limit(limit)
				.skip(skip)
				.sort({ id: -1 });
			totalDoc = await AccessoriesVendorModel.countDocuments({ $or: [{ businessName: { $regex: keyword, $options: 'i' } }] });
		}

		return apiResponse.successResponseWithData(res, 'User Get Successfully', {
			vendors: vendors,
			totalDoc: totalDoc
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const addDriverFromStore = async (req, res) => {
	try {
		const { fullName, phone, email, dob, address } = req.body;
		const password = generateRandomPassword(8);

		const insertVal = {
			fullName,
			phone,
			email,
			password,
			role: 'driver',
			vendorId: req?.user?.id,
			status: 'email_verified',
			performingRole: 'driver',
			address,
			isChangePasswordRequired: true
		};
		const user = await new UserModel(insertVal).save();
		const data = {
			_id: user._id,
			fullName,
			phone,
			email,
			role: user.role,
			address,
			status: user.status,
			vendorId: user.vendorId,
			performingRole: user.performingRole,
			password
		};
		await send('temporary-credential-for-driver.html', email, {
			subject: 'Temporary Account Login Details',
			user: { firstName: fullName },
			siteName: process.env.SITENAME,
			email: email,
			password: password
		});

		return apiResponse.successResponseWithData(res, 'Account has been created', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
const haversineDistance = (lat1, lon1, lat2, lon2) => {
	const toRadians = (deg) => (deg * Math.PI) / 180;
	const R = 3958.8; // miles
	const dLat = toRadians(lat2 - lat1);
	const dLon = toRadians(lon2 - lon1);
	const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	return R * c;
};
export const searchNearbyVendorsBySubCategory = async (req, res) => {
	try {
		const { latitude, longitude, distance = 10, shopSubCategory, page_number = 1, page_size = 10 } = req.query;

		if (!latitude || !longitude || !distance || !shopSubCategory) {
			return apiResponse.ErrorResponse(res, 'Latitude, Longitude, Distance, and shopSubCategory are required.');
		}

		const lat = Number(latitude);
		const lon = Number(longitude);
		const distLimit = Number(distance);
		const currentPage = parseInt(page_number);
		const perPage = parseInt(page_size);

		// Step 1: Fetch all vendors with location and matching shopSubCategory
		const allVendors = await UserModel.find({
			'role': { $in: ['cannabis', 'accessories', 'seeds'] },
			'businessAddress.google.latitude': { $exists: true },
			'businessAddress.google.longitude': { $exists: true },
			'shopSubCategory': shopSubCategory
		})
			.select('_id fullName email performingRole businessName businessAddress storeType')
			.lean();

		const matchingVendors = [];

		for (const vendor of allVendors) {
			const role = vendor.performingRole?.toLowerCase();
			const storeType = vendor.storeType?.toLowerCase();
			const address = vendor.businessAddress?.google;

			if (!role || !address?.latitude || !address?.longitude) continue;

			const vendorLat = parseFloat(address.latitude);
			const vendorLon = parseFloat(address.longitude);
			const dist = haversineDistance(lat, lon, vendorLat, vendorLon);

			if (role === 'cannabis') {
				if (dist <= distLimit) {
					matchingVendors.push({ ...vendor, distance: parseFloat(dist.toFixed(2)) });
				}
			} else if (role === 'accessories' || role === 'seeds') {
				const isLocalOrHybrid = ['local', 'hybrid'].includes(storeType);
				const isOnlineOrHybrid = ['online', 'hybrid'].includes(storeType);

				if ((isLocalOrHybrid && dist <= distLimit) || isOnlineOrHybrid) {
					matchingVendors.push({ ...vendor, distance: parseFloat(dist.toFixed(2)) });
				}
			}
		}

		// Sort by distance ascending
		matchingVendors.sort((a, b) => a.distance - b.distance);

		// Pagination
		const total = matchingVendors.length;
		const startIndex = (currentPage - 1) * perPage;
		const paginatedVendors = matchingVendors.slice(startIndex, startIndex + perPage);

		return apiResponse.successResponseWithData(res, 'Vendors fetched successfully.', {
			vendors: paginatedVendors,
			totalDoc: total
			// page_number: currentPage,
			// page_size: perPage,
			// total_pages: Math.ceil(total / perPage)
		});
	} catch (error) {
		logger.error('Error in searchNearbyVendorsBySubCategory:', error);
		return apiResponse.ErrorResponse(res, 'Internal server error');
	}
};
export const deleteCustomer = async (req, res) => {
	try {
		const id = req?.user?.id;
		const order = await OrderModel.findOne({
			'customer.customerId': id,
			'status': { $nin: ['completed', 'cancelled'] }
		});
		if (order) {
			return apiResponse.ErrorResponse(res, 'Order is pending yet, please cancelled or completed ordered first before delete account.');
		}
		const user = await UserModel.findOneAndUpdate(
			{ _id: id, status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } },
			{ $set: { status: 'deleted' } },
			{ runValidators: true, new: true }
		);
		if (!user) {
			return apiResponse.ErrorResponse(res, 'User is not found!');
		}
		// await CustomerModel.findOneAndDelete({ customer: id });
		// await OrderModel.deleteMany({ 'customer.customerId': id });

		return apiResponse.successResponseWithData(res, 'User Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const deleteDriver = async (req, res) => {
	try {
		const id = req?.user?.id;
		const order = await OrderModel.findOne({
			'driver.driverId': new ObjectId(id),
			'status': { $nin: ['completed', 'cancelled'] }
		});
		if (order) {
			return apiResponse.ErrorResponse(res, 'Order is pending yet, please cancelled or completed ordered first before delete account.');
		}

		const user = await UserModel.findOneAndUpdate(
			{ _id: new ObjectId(id), status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } },
			{ $set: { status: 'deleted' } },
			{ runValidators: true, new: true }
		);

		if (!user) {
			return apiResponse.ErrorResponse(res, 'User is not found!');
		}
		// await CustomerModel.findOneAndDelete({ customer: id });
		// await OrderModel.deleteMany({ 'customer.customerId': id });

		return apiResponse.successResponseWithData(res, 'User Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
