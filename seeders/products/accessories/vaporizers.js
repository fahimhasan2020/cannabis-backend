import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedVaporizersProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories6@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Vaporizers' }).select({ _id: 1 });

	const data = [
		{
			name: 'Portable Vaporizer',
			description: 'Portable Vaporizer is compact and easy to use, perfect for vaping on the go. Features adjustable temperature settings.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Portable Device', 'On-the-Go', 'Compact Design'],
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
			images: ['1740828037232-615cKZP0LjL.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Desktop Vaporizer',
			description: 'Desktop Vaporizer is ideal for home use, offering powerful performance and large vapor production.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Home Use', 'Stationary Device', 'Powerful Performance'],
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
			images: ['1740828089742-Best-Desktop-Vaporizers-2021.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Pen Vaporizer',
			description: 'Pen Vaporizer is sleek and discreet, perfect for everyday use. Easy to use and charge.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Slim Design', 'Discreet Use', 'Easy Carry'],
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
			images: ['1740828127277-YocanArmor-vaporizer_2d974441-3b3e-432c-98c4-0359cc9186a5.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Concentrate Vaporizer',
			description: 'Concentrate Vaporizer delivers powerful hits with its advanced heating technology. Perfect for wax and shatter.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Wax Compatible', 'Oil Use', 'High Potency'],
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
			images: ['1740828163034-317Pi1oSWhL.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Dry Herb Vaporizer',
			description: 'Dry Herb Vaporizer is designed for optimal flavor and vapor production. Easy to load and clean.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Herbal Use', 'Natural Flavor', 'Combustion-Free'],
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
			images: ['1743069203423-dry-herb-vaporizer.jpg'],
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
	console.log('Vaporizers Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
