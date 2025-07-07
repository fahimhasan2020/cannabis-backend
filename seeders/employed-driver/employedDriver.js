import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();

import randomProfile from 'random-profile-generator';
import { UserModel } from '../../models/UserModel.js';

async function seedEmployedDriver() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor@cannabis.com' });

	const driver = {
		fullName: 'John Rich',
		phone: '10215431988',
		email: 'employed.driver@cannabis.com',
		vendorId: vendor._id,
		password: 'Password@321',
		dob: '2024-06-06T04:51:19.000+00:00',
		status: 'email_verified',
		role: 'driver',
		performingRole: 'driver',
		balance: 10000,
		isChangePasswordRequired: true,
		address: {
			streetNumber: 100,
			state: 'Michigan',
			apartment: '10/A',
			google: {
				latitude: 37.7749,
				longitude: -122.4194,
				latitudeDelta: 0.01,
				longitudeDelta: 0.01
			}
		}
	};

	// Create vendor user
	await new UserModel(driver).save();
	for (let i = 1; i <= 25; i++) {
		let profile = randomProfile.profile();
		driver.fullName = profile.fullName;
		driver.email = `employed.driver${i}@cannabis.com`;
		driver.phone = `124356524${i}`;
		await new UserModel(driver).save();
	}

	console.log('Employed Driver created successfully');

	// Close the database connection
	await mongoose.disconnect();
}

// Execute the admin seeder
seedEmployedDriver()
	.then(() => {
		console.log('Employed Driver seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding admin:', err);
		process.exit(1);
	});
