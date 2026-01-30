import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { UserModel } from '../../models/UserModel.js';
import { AeroPayMerchantAccountSettingModel } from '../../models/AeroPayMerchantAccountSetting.js';

async function seedUser() {
	try {
		// Connect to the database
		await mongoose.connect(process.env.MONGODB_URL);

		// Define admin data
		const adminData = {
			fullName: 'Jon Hofer',
			phone: '5555555555',
			email: 'jon@droppzapp.com',
			password: 'Jon1234!',
			dob: '1970-04-01T04:51:19.000+00:00',
			role: ['admin'],
			performingRole: 'admin',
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
			},
			status: 'active',
			lastLoginTime: new Date()
		};

		// Check if the admin user already exists
		const existingAdmin = await UserModel.findOne({ email: adminData.email });

		if (existingAdmin) {
			console.log('Admin account already exists. Skipping creation.');
		} else {
			// Create the admin account
			const adminUser = await new UserModel(adminData).save();

			// Create AeroPay admin credential entry
			const aeroPayAdminCredential = {
				apiKey: process.env.AEROPAY_ADMIN_API_KEY,
				apiSecret: process.env.AEROPAY_ADMIN_API_SECRET,
				type: 'admin',
				user: adminUser._id,
				merchantId: process.env.AEROPAY_ADMIN_MERCHANT_ID
			};

			await new AeroPayMerchantAccountSettingModel(aeroPayAdminCredential).save();

			console.log('Admin account created successfully.');
		}
	} catch (error) {
		console.error('Error seeding admin user:', error);
	} finally {
		// Close the database connection
		await mongoose.disconnect();
		console.log('Database connection closed.');
	}
}

// Execute the admin seeder
seedUser()
	.then(() => {
		console.log('Admin seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error during seeding:', err);
		process.exit(1);
	});
