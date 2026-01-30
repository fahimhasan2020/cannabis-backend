import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AssignDriverModel } from '../models/AssignDriver.js';
import { OrderModel } from '../models/OrderModel.js';
import { UserModel } from '../models/UserModel.js';
import Obj from 'mongoose';
import { sendNotificationToAssignedDriver } from '../socket/order.js';
import { DriverModel } from '../models/Driver.js';
import { sendOrderNotification } from '../helpers/notification.js';
// import { io } from '../server.js';
const ObjectId = Obj.Types.ObjectId;
export const assignDriver = async (req, res) => {
	try {
		const { vendor, order, driver } = req.body;
		const insertVal = {
			vendor,
			order,
			driver,
			status: 'pending'
		};
		const isValidOrder = await OrderModel.findOne({
			_id: order,
			$and: [{ status: { $ne: 'delivered' } }, { orderType: 'delivery' }, { status: { $ne: 'assign_driver' } }, { status: { $ne: 'cancelled' } }]
		});
		if (!isValidOrder) {
			return apiResponse.ErrorResponse(res, 'Invalid order');
		}
		const isActiveDriver = await UserModel.findOneAndUpdate(
			{ _id: new ObjectId(driver), status: 'active', driverStatus: 'active' },
			{ $set: { driverStatus: 'busy' } }
		);

		if (!isActiveDriver) {
			return apiResponse.ErrorResponse(res, 'This driver is currently unavailable for order deliveries.');
		}

		const assignDriver = await new AssignDriverModel(insertVal).save();
		const driverInfo = await DriverModel.findOne({ driver: isActiveDriver?._id });
		const orderInfo = await OrderModel.findOneAndUpdate(
			{
				_id: order,
				$and: [{ status: { $ne: 'delivered' } }, { orderType: 'delivery' }, { status: { $ne: 'assign_driver' } }, { status: { $ne: 'cancelled' } }]
			},
			{
				$set: {
					status: 'assign_driver',
					driver: {
						driverId: isActiveDriver._id,
						fullName: isActiveDriver.fullName,
						assignDriverId: assignDriver._id,
						email: isActiveDriver?.email,
						drivingLicenseNumber: driverInfo?.drivingLicenseNumber,
						licensePlateNumber: driverInfo?.licensePlateNumber
					}
				},
				$push: { trackingLog: { status: 'assign_driver', dateAndTime: Date.now() } }
			},
			{ new: true }
		);
		const data = await AssignDriverModel.findOne({ _id: assignDriver._id });
		sendNotificationToAssignedDriver(req.io, 'You have received a new order from the vendor.', driver, data);
		sendOrderNotification(orderInfo, 'assign_driver');
		return apiResponse.successResponseWithData(res, 'Assign Driver Added Successfully', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getNewOrderByDriver = async (req, res) => {
	try {
		const data = await AssignDriverModel.findOne({
			driver: new ObjectId(req?.user?.id),
			$or: [{ status: 'pending' }, { status: 'accept' }, { status: 'hold' }, { status: 'pickup' }]
		}).sort({ _id: -1 });

		const order = await OrderModel.findOne({ _id: data?.order });
		if (!order) {
			return apiResponse.successResponseWithData(res, 'No Order has found.', null);
		}
		const obj = {
			assignId: data?._id,
			orderDeliveryStatus: data?.status,
			order: order
		};
		return apiResponse.successResponseWithData(res, 'Assign Driver Get Successfully', obj);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const acceptOrCancelledOrderRequest = async (req, res) => {
	try {
		const { assignId } = req.params;
		const { status } = req.body;

		const assignDriver = await AssignDriverModel.findOneAndUpdate(
			{
				_id: new ObjectId(assignId),
				driver: new ObjectId(req?.user?.id),
				status: 'pending'
			},
			{ $set: { status } },
			{ runValidators: true, new: true }
		);

		if (!assignDriver) {
			return apiResponse.ErrorResponse(res, 'Data not found!');
		}
		if (status === 'cancelled') {
			await UserModel.findOneAndUpdate(
				{ _id: new ObjectId(assignDriver.driver), status: 'active', driverStatus: 'busy' },
				{ $set: { driverStatus: 'active' } }
			);
			await OrderModel.findOneAndUpdate(
				{
					_id: assignDriver.order
				},
				{ $set: { status: 'processing' } }
			);
		}
		if (status === 'accept') {
			// const currentTime = new Date().toLocaleTimeString(undefined, {
			// 	hour: '2-digit',
			// 	minute: '2-digit',
			// 	hour12: true
			// });
			const currentTime = new Date();
			const vehicle = await DriverModel.findOne({ driver: new ObjectId(assignDriver.driver) });

			await OrderModel.findOneAndUpdate(
				{ _id: assignDriver.order },
				{
					$set: {
						'delivery.startTime': currentTime,
						'vehicle': {
							vehicleModel: vehicle?.vehicleModel,
							vehicleColor: vehicle?.vehicleColor,
							vin: vehicle?.vin,
							vehicleRegistration: vehicle?.vehicleRegistration,
							licensePlateNumber: vehicle?.licensePlateNumber
						}
					}
				}
			);
		}

		return apiResponse.successResponseWithData(res, 'Update Successfully', assignDriver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const pickUpOrCancelOrderRequest = async (req, res) => {
	try {
		const { assignId } = req.params;
		const { status } = req.body;

		const assignDriver = await AssignDriverModel.findOneAndUpdate(
			{
				_id: new ObjectId(assignId),
				driver: new ObjectId(req?.user?.id),
				status: 'accept'
			},
			{ $set: { status } },
			{ runValidators: true, new: true }
		);

		if (!assignDriver) {
			return apiResponse.ErrorResponse(res, 'Data not found!');
		}
		if (status === 'cancelled') {
			await UserModel.findOneAndUpdate(
				{ _id: new ObjectId(assignDriver.driver), status: 'active', driverStatus: 'busy' },
				{ $set: { driverStatus: 'active' } }
			);
			await OrderModel.findOneAndUpdate(
				{
					_id: assignDriver.order
				},
				{ $set: { status: 'processing' } }
			);
		}
		if (status === 'pickup') {
			await UserModel.findOneAndUpdate({ _id: new ObjectId(assignDriver.vendor), status: 'active' }, { $inc: { totalPickup: 1 } }, { new: true });
			const order = await OrderModel.findOneAndUpdate(
				{
					_id: assignDriver.order
				},
				{ $set: { status: 'enroute' } }
			);
			sendOrderNotification(order, status);
		}
		return apiResponse.successResponseWithData(res, 'Update Successfully', assignDriver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const deliveredOrCancelOrder = async (req, res) => {
	try {
		const { assignId } = req.params;
		const { status } = req.body;

		const assignDriver = await AssignDriverModel.findOneAndUpdate(
			{
				_id: new ObjectId(assignId),
				driver: new ObjectId(req?.user?.id),
				status: 'pickup'
			},
			{ $set: { status } },
			{ runValidators: true, new: true }
		);

		if (!assignDriver) {
			return apiResponse.ErrorResponse(res, 'Data not found!');
		}
		if (status === 'delivered') {
			const order = await OrderModel.findOne({ _id: assignDriver.order });

			await UserModel.findOneAndUpdate(
				{ _id: new ObjectId(assignDriver.driver), status: 'active', driverStatus: 'busy' },
				{ driverStatus: 'active', $inc: { balance: order?.deliveryFee, totalDeliver: 1 } },
				{ new: true }
			);

			await UserModel.findOneAndUpdate({ _id: new ObjectId(assignDriver.vendor), status: 'active' }, { $inc: { totalDeliver: 1 } });
			// const currentTime = new Date().toLocaleTimeString(undefined, {
			// 	hour: '2-digit',
			// 	minute: '2-digit',
			// 	hour12: true
			// });
			const currentTime = new Date();

			await OrderModel.findOneAndUpdate(
				{
					_id: assignDriver.order
				},
				{
					$set: { 'status': 'delivered', 'delivery.endTime': currentTime, 'delivery.deliveryDate': new Date() },
					$push: { trackingLog: { status: 'delivered', dateAndTime: Date.now() } }
				}
			);
			sendOrderNotification(order, status);
		} else if (status === 'cancelled') {
			await UserModel.findOneAndUpdate(
				{ _id: new ObjectId(assignDriver.driver), status: 'active', driverStatus: 'busy' },
				{ $set: { driverStatus: 'active' } }
			);
			await OrderModel.findOneAndUpdate(
				{
					_id: assignDriver.order
				},
				{ $set: { status: 'cancelled' }, $push: { trackingLog: { status: 'cancelled', dateAndTime: Date.now() } } }
			);
			await UserModel.findOneAndUpdate({ _id: new ObjectId(assignDriver.vendor), status: 'active' }, { $inc: { totalPickup: -1 } });
		}
		return apiResponse.successResponseWithData(res, 'Update Successfully', assignDriver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deliveryHistory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const deliver = await AssignDriverModel.find({ driver: new ObjectId(req?.user?.id) })
			.limit(limit)
			.skip(skip)
			.sort({ id: -1 });

		const totalDoc = await AssignDriverModel.countDocuments({ driver: new ObjectId(req?.user?.id) });

		return apiResponse.successResponseWithData(res, 'Delivery history get successfully', { deliver, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deliveryDetails = async (req, res) => {
	try {
		const { assignId } = req.params;
		const data = await AssignDriverModel.findOne({ _id: new ObjectId(assignId), driver: new ObjectId(req?.user?.id) });

		return apiResponse.successResponseWithData(res, 'Assign Driver Get Successfully', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
