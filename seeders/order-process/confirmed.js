import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { OrderModel } from '../../models/OrderModel.js';

export async function seedOrderConfirmed() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	const order = await OrderModel.find({ status: 'order_placed' }).limit(15);
	for (let i = 0; i < 15; i++) {
		order[i].trackingLog.push({
			status: 'confirmed'
		});
		order[i].status = 'confirmed';
		await order[i].save();
	}
	console.log('Order Confirmed Successfully!');
}
