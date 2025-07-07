import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { SiteSettingModel } from '../../../models/SiteSettings.js';

dotenv.config();

const seedSiteSettings = async () => {
	try {
		// Connect to the database
		await mongoose.connect(process.env.MONGODB_URL);

		// Define the new site settings to be seeded or updated
		const siteSettingData = {
			email: 'info@cannabis.com',
			phone: '1731581988',
			initialDeliveryCharge: {
				amount: 10,
				type: 'fixed'
			},
			deliveryCharge: {
				amount: 40,
				type: 'fixed'
			},
			serviceFee: {
				amount: 10,
				type: 'fixed'
			},
			driverFee: {
				amount: 30,
				type: 'fixed'
			},
			vendorMonthlyFee: {
				amount: 40,
				type: 'fixed'
			},
			driverPaymentProcessingFee: {
				amount: 40,
				type: 'fixed'
			},
			orderTax: {
				amount: 5,
				type: 'percentage'
			},
			appCoupon: {
				amount: 10,
				discountType: 'percentage',
				maximumDiscountAmount: 200,
				minimumOrderAmount: 1000,
				code: '124Abc'
			}
		};

		// Check if site settings already exist and update or insert accordingly
		const existingSetting = await SiteSettingModel.findOne();

		if (existingSetting) {
			// Update existing settings with new data
			await SiteSettingModel.updateOne({}, { $set: siteSettingData });
			console.log('Site settings updated successfully.');
		} else {
			// Insert new site settings
			await SiteSettingModel.create(siteSettingData);
			console.log('Site settings created successfully.');
		}
	} catch (error) {
		console.error('Error managing site settings:', error);
	} finally {
		// Close the database connection
		mongoose.disconnect();
	}
};

// Run the seeder
seedSiteSettings()
	.then(() => process.exit(0))
	.catch(() => process.exit(1));
