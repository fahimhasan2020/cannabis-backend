import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { OrderModel } from '../../models/OrderModel.js';
import { UserModel } from '../../models/UserModel.js';
import { AssignDriverModel } from '../../models/AssignDriver.js';

export async function seedOrderDelivered() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	const order = await OrderModel.find({ status: 'assign_driver' }).limit(2);
	for (let i = 0; i < 2; i++) {
		const driver = await UserModel.findOneAndUpdate(
			{ _id: order[i].driver.driverId, status: 'active', driverStatus: 'busy' },
			{ $set: { driverStatus: 'active' } }
		);
		const assignDriverId = await AssignDriverModel.findOneAndUpdate({ _id: order[i].driver.assignDriverId }, { $set: { status: 'delivered' } });
		order[i].trackingLog.push({
			status: 'delivered'
		});
		order[i].status = 'delivered';
		await order[i].save();
	}

	console.log('Order Delivery  Successfully!');
}
