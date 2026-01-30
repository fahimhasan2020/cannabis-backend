import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { OrderModel } from '../../models/OrderModel.js';

export async function seedOrderProcessing() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	const order = await OrderModel.find({ status: 'confirmed' }).limit(10);

	for (let i = 0; i < 10; i++) {
		order[i].trackingLog.push({
			status: 'processing'
		});
		order[i].status = 'processing';
		await order[i].save();
	}
	console.log('Order Processing Successfully!');
}
