import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../models/CategoryModel.js';
import { ShopSubCategoryModel } from '../../models/ShopSubCategoryModel.js';

async function seedCategory() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);

	// Fetch active categories from the ShopCategoryModel
	const categories = await ShopCategoryModel.find({ status: 'active' });

	// Data for shop subcategories
	const shopSubCategoryData = [
		// {
		// 	name: 'Cannabis Retailer',
		// 	label: 'cannabisRetailer',
		// 	shopCategory: categories[0]._id,
		// 	icon: '1733216657490-cannabis-retailer.png',
		// 	orderNumber: 1,
		// 	status: 'active'
		// },
		// {
		// 	name: 'Medical Cannabis Retailer',
		// 	label: 'medicalCannabisRetailer',
		// 	shopCategory: categories[0]._id,
		// 	icon: '1733216750001-medical-cannabis-retailer.png',
		// 	orderNumber: 2,
		// 	status: 'active'
		// },
		{
			name: 'Cannabis Producer',
			label: 'cannabisProducer',
			shopCategory: categories[3]._id,
			icon: '1733219209702-cannabis-producer.png',
			orderNumber: 3,
			status: 'active'
		},
		{
			name: 'Cannabis Processor',
			label: 'cannabisProcessor',
			shopCategory: categories[3]._id,
			icon: '1733219297123-cannabis-processor.png',
			orderNumber: 4,
			status: 'active'
		},
		// {
		// 	name: 'Local Accessory Retailer',
		// 	label: 'localAccessoryRetailer',
		// 	shopCategory: categories[1]._id,
		// 	icon: '1733219364241-local-accessories-retailer.png',
		// 	orderNumber: 5,
		// 	status: 'active'
		// },
		// {
		// 	name: 'Online Accessory Retailer',
		// 	label: 'onlineAccessoryRetailer',
		// 	shopCategory: categories[1]._id,
		// 	icon: '1733219428135-online-accessories-retailer.png',
		// 	orderNumber: 6,
		// 	status: 'active'
		// },

		// {
		// 	name: 'Seed Vendor',
		// 	label: 'seedVendor',
		// 	shopCategory: categories[2]._id,
		// 	icon: '1733219631003-seed vendors.png',
		// 	orderNumber: 9,
		// 	status: 'active'
		// }
		{
			name: 'Local Hemp Retailer',
			label: 'localHempRetailer',
			shopCategory: categories[1]._id,
			icon: '1733219502014-local-hemp.png',
			orderNumber: 7,
			status: 'active'
		},
		{
			name: 'Online Hemp Retailer',
			label: 'onlineHempRetailer',
			shopCategory: categories[1]._id,
			icon: '1733219554813-online-hemp-retailer.png',
			orderNumber: 8,
			status: 'active'
		},
		{
			name: 'Medical Cannabis Authorization',
			label: 'medicalCannabisAuthorization',
			shopCategory: categories[3]._id,
			icon: '1733219711395-medical-cannabis-authorization.png',
			orderNumber: 10,
			status: 'active'
		},
		{
			name: 'Clone Vendor',
			label: 'cloneVendor',
			shopCategory: categories[3]._id, // dont know what will happen here, later we will work here
			icon: '1733219799540-clone-vendor.png',
			orderNumber: 11,
			status: 'active'
		}
	];

	// Loop through each subcategory data and upsert it
	for (const subCategory of shopSubCategoryData) {
		await ShopSubCategoryModel.updateOne(
			{ name: subCategory.name }, // Check if a subcategory with the same name exists
			{ $set: subCategory }, // Update the subcategory with the new data
			{ upsert: true } // If it doesn't exist, insert the new subcategory
		);
	}

	console.log('Shop Sub Category created/updated successfully');

	// Close the database connection
	await mongoose.disconnect();
}

// Execute the seeding function
seedCategory()
	.then(() => {
		console.log('Shop Sub Category seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding Product:', err);
		process.exit(1);
	});
