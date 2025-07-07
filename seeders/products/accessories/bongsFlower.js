import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedBongsFlowerProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories2@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Bongs Flower' }).select({ _id: 1 });

	const data = [
		{
			name: 'Classic Glass Bong',
			description: 'Classic Glass Bong delivers smooth hits with its simple and elegant design. Made from high-quality glass.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Glass Bong', 'Water Pipe', 'Herb Accessories'],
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
			images: ['1740822238255-classic-glass-beaker-bong-small-pink_1080x.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Percolator Bong',
			description: 'Percolator Bong features advanced filtration for smoother hits. Made from durable glass.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Percolator Bong', 'Glass Bong', 'Water Pipe'],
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
			images: ['1740822336369-645547 (4)_1.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Silicone Bong',
			description: 'Silicone Bong is virtually indestructible and perfect for travel. Easy to clean and use.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['silicone bong', 'unbreakable bong', 'dab rig'],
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
			images: ['1740822381862-s-l1200.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Beaker Bong',
			description: 'Beaker Bong offers stability and smooth hits with its wide base and scientific glass design.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['beaker bong', 'glass bong', 'water pipe'],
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
			images: ['1740822432251-bong-12-beaker-bong-fat-buddha-glass-30108196831400.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Recycler Bong',
			description: 'Recycler Bong provides exceptional filtration and smooth hits with its innovative design.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['dab rig', 'concentrate', 'wax'],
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
			images: ['1740822474368-bong-double-bubble-recycler-bong-fat-buddha-glass-35666062737576.webp'],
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
	console.log('Bongs Flower Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
