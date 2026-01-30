import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHoodiesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories6@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hoodies' }).select({ _id: 1 });

	const data = [
		{
			name: 'Pullover Hoodie',
			description: 'Pullover Hoodie is warm and comfortable, made from high-quality fabric. Perfect for casual wear.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Casual Comfort', 'Oversized Fit', 'Warm Layering'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Shatter',
					sku: 'SHG1',
					price: 39.99,
					inventory: {
						quantity: 50,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210001',
					taxCode: 'TAX002'
				}
			],
			images: ['1740825174256-6547ef83497f67591067823a-ijarl-men-39-s-fleece-pullover-hoodie.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Zip-Up Hoodie',
			description: 'Zip-Up Hoodie offers easy wear and versatility, made from soft and durable fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Versatile Style', 'Lightweight Zip', 'Sporty Look'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Diamonds',
					sku: 'LRD1',
					price: 59.99,
					inventory: {
						quantity: 75,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210002',
					taxCode: 'TAX002'
				}
			],
			images: ['1740825229607-6586b6ae9a9ab76bc3314f60-men-s-heavyweight-thermal-zip-up-hoodie.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Graphic Hoodie',
			description: 'Graphic Hoodie features unique and stylish designs, made from high-quality fabric for comfort.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Bold Prints', 'Streetwear Vibes', 'Trendy Design'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Crumble',
					sku: 'CRW1',
					price: 34.99,
					inventory: {
						quantity: 60,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210003',
					taxCode: 'TAX002'
				}
			],
			images: ['1740825268687-Screenshot_2024-02-26_at_13.34.59.avif'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Athletic Hoodie',
			description: 'Athletic Hoodie is perfect for workouts and outdoor activities, made from moisture-wicking fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Performance Fabric', 'Moisture-Wicking', 'Gym Essential'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Terp Sauce',
					sku: 'TSA1',
					price: 54.99,
					inventory: {
						quantity: 40,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210004',
					taxCode: 'TAX002'
				}
			],
			images: ['1740825313757-1f4da8c82f3414fdf9ee08dfc3325e04.jpg_720x720q80.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Fleece Hoodie',
			description: 'Fleece Hoodie is warm and cozy, made from soft fleece fabric. Perfect for colder weather.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Cozy Warmth', 'Soft Texture', 'Winter Ready'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Budder',
					sku: 'BDR1',
					price: 44.99,
					inventory: {
						quantity: 70,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210005',
					taxCode: 'TAX002'
				}
			],
			images: ['1740825354574-web-1_ce4e683f-d353-432e-8054-17dc14672a97.webp'],
			discounts: [
				{
					code: 'BUDDER10',
					value: 10,
					type: 'percentage'
				}
			]
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await AccessoriesProductModel(item).save();
		})
	);
	console.log('Hoodies Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
