import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { OrderModel } from '../models/OrderModel.js';
import { AssignDriverModel } from '../models/AssignDriver.js';
import { seedOrderPlace } from './order-process/placeOrder.js';
import { seedOrderConfirmed } from './order-process/confirmed.js';
import { seedOrderProcessing } from './order-process/processing.js';
import { seedOrderAssignDriver } from './order-process/assignDriver.js';
import { seedOrderDelivered } from './order-process/delivered.js';
import { AddressModel } from '../models/AddressModel.js';

async function seedUser() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	await OrderModel.deleteMany();
	await AssignDriverModel.deleteMany();
	// await AddressModel.deleteMany();
	await seedOrderPlace();
	await seedOrderConfirmed();
	await seedOrderProcessing();
	// await seedOrderAssignDriver();
	// await seedOrderDelivered();
}

// Execute the admin seeder
seedUser()
	.then(() => {
		console.log('Order seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding Product:', err);
		process.exit(1);
	});
