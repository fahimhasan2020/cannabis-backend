import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { OrderModel } from '../../models/OrderModel.js';
import { UserModel } from '../../models/UserModel.js';
import { AssignDriverModel } from '../../models/AssignDriver.js';

export async function seedOrderAssignDriver() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	const order = await OrderModel.find({ status: 'processing' }).limit(5);
	const driver = await UserModel.find({ status: 'active', driverStatus: 'active', role: 'driver' }).limit(5);
	for (let i = 0; i < 5; i++) {
		const assignDriverId = await AssignDriverModel({
			vendor: order[i].vendor.vendorId,
			order: order[i]._id,
			driver: driver[i].id,
			status: 'pending'
		}).save();
		order[i].trackingLog.push({
			status: 'assign_driver'
		});

		order[i].driver = { driverId: driver[i]._id, fullName: driver[i].fullName, assignDriverId };
		order[i].status = 'assign_driver';
		driver[i].driverStatus = 'busy';
		await driver[i].save();
		await order[i].save();
	}

	console.log('Order Assigned Successfully!');
}
