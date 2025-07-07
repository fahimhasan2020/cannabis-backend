import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedTorchesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories4@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Torches' }).select({ _id: 1 });

	const data = [
		{
			name: 'Butane Torch Lighter',
			description: 'Butane Torch Lighter offers a powerful flame for all your lighting needs. Refillable and durable.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Refillable Lighter', 'Windproof Flame', 'Precision Ignition'],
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
			images: ['1740827070594-65bd52329a7e5b02c3719974-culinary-butane-torch-professional.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Hemp Wick',
			description: 'Hemp Wick is a natural and eco-friendly alternative to traditional lighters, providing a cleaner burn.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Natural Wick', 'Slow Burn', 'Eco-Friendly'],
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
			images: ['1740827111545-HBW48NA-S.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Electric Lighter',
			description: 'Electric Lighter is windproof and rechargeable, perfect for all weather conditions.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Rechargeable Lighter', 'Flameless Ignition', 'USB Charging'],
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
			images: ['1740827163523-61xgu8JF4wL._AC_SL1500_.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Jet Flame Lighter',
			description: 'Jet Flame Lighter provides a strong and steady flame, ideal for outdoor use and camping.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['High-Powered Flame', 'Wind Resistant', 'Butane Fuel'],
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
			images: ['1740827205603-0681994_premium-black-double-fire-pot-style-butane-jet-flame-cigarete-windproof-gas-lighter.jpeg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Traditional Lighter',
			description: 'Traditional Lighter is reliable and easy to use, perfect for everyday use.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Disposable Lighter', 'Classic Design', 'Pocket-Sized'],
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
			images: ['1740827258354-51yRW8-fIUL.jpg'],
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
	console.log('Torches Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
