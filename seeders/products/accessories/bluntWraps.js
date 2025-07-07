import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedBluntWrapsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories1@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Blunt Wraps' }).select({ _id: 1 });

	const data = [
		{
			name: 'Classic Blunt Wraps',
			description: 'Classic Blunt Wraps provide a smooth and slow burn, made from high-quality materials.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['blunt wraps', 'classic blunt', 'tobacco wraps'],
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
			images: ['1740820835677-blunt-wrap-king-size-slim-classic-unbleached-blaettchen-papers.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Hemp Blunt Wraps',
			description: 'Hemp Blunt Wraps are eco-friendly and offer a natural and clean smoking experience.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['hemp wraps', 'blunt wraps', 'natural wraps'],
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
			images: ['1740820917347-wholesale-juicy-jays-hemp-wraps-blunt-manic.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Flavored Blunt Wraps',
			description: 'Flavored Blunt Wraps add a burst of flavor to your smoke, available in various delicious flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['BHO', 'shatter', 'concentrate'],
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
			images: ['1740820996416-Juicy_Natural_Hemp_Flavored_Blunt_Wraps_0f986532-0634-43a0-9633-b1a3efb52bdc.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Tobacco-Free Blunt Wraps',
			description: 'Tobacco-Free Blunt Wraps are perfect for those who prefer a non-tobacco option, made from natural materials.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Hemp Wraps', 'CBD Wraps', 'Herbal Wraps', 'Concentrate Wraps'],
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
			images: ['1740821084961-AssortedPackWhiteBackground-e1668757957148.jpeg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Organic Blunt Wraps',
			description: 'Organic Blunt Wraps are made from organic materials, providing a pure and natural smoking experience.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Organic Blunt Wraps', 'Natural Blunt Wraps', 'BHO Blunt Wraps'],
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
			images: ['1740821204707-Natural_Web-Images_1200x1200.webp'],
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
	console.log('Blunt Wraps Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
