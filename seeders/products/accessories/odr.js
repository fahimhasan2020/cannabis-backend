import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedOdrProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories8@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Odor Management' }).select({ _id: 1 });

	const data = [
		{
			name: 'Odor Eliminator Spray',
			description: 'Odor Eliminator Spray neutralizes and eliminates odors, leaving a fresh and clean scent.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Air Freshener', 'Spray Deodorizer', 'Odor Removal'],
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
			images: ['1740825864688-gh-best-odor-eliminators-663e8d2005d7f.avif'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Odor Absorbing Gel',
			description: 'Odor Absorbing Gel effectively absorbs and neutralizes odors, perfect for any room or space.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Gel Deodorizer', 'Odor Control', 'Air Purifier'],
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
			images: ['1740825912715-Top_Open.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Odor Neutralizing Candle',
			description: 'Odor Neutralizing Candle burns cleanly and helps eliminate odors, leaving a pleasant scent.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Scented Candle', 'Odor Removal', 'Home Fragrance'],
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
			images: ['1740825954785-81BbPvAyWOL.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Charcoal Odor Absorber',
			description: 'Charcoal Odor Absorber naturally absorbs and eliminates odors, perfect for any space.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Activated Charcoal', 'Odor Absorber', 'Natural Deodorizer'],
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
			images: ['1740825998917-91t-mjagViL.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Odor Blocking Bags',
			description: 'Odor Blocking Bags are perfect for storing items while preventing odors from escaping.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Odor Barrier', 'Storage Bags', 'Smell Proof'],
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
			images: ['1740826156287-NyloPro-multiuse-bag-small-2_2048x.webp'],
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
	console.log('ODR Management Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
