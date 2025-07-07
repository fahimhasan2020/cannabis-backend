import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { ShopSubCategoryModel } from '../../../models/ShopSubCategoryModel.js';

async function seedCategory() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);

	// Fetch active categories from the ShopCategoryModel
	const categories = await ShopCategoryModel.find({ status: 'active' });

	// Data for shop subcategories
	const shopSubCategoryData = [
		{
			name: 'Cannabis Retailer',
			label: 'cannabisRetailer',
			shopCategory: categories[0]._id,
			icon: '1733216657490-cannabis-retailer.png',
			orderNumber: 1,
			status: 'active'
		},
		{
			name: 'Medical Cannabis Retailer',
			label: 'medicalCannabisRetailer',
			shopCategory: categories[0]._id,
			icon: '1733216750001-medical-cannabis-retailer.png',
			orderNumber: 2,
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
