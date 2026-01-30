import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedStorageContainerProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories3@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Storage Containers' }).select({ _id: 1 });

	const data = [
		{
			name: 'Airtight Storage Jar',
			description: 'Airtight Storage Jar to keep your herbs fresh and secure. Made from high-quality glass.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Airtight Container', 'Food Storage', 'Kitchen Essentials'],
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
			images: ['1740826840645-11_1fc4b97d-4c0f-4932-9b25-9c941c195bc8.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Smell Proof Bag',
			description: 'Smell Proof Bag ensures discretion and freshness for your herbs. Durable and easy to use.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Odorless Storage', 'Discreet Bag', 'Travel Storage'],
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
			images: ['1740826878891-91mnkvnEwUL.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Lockable Storage Box',
			description: 'Lockable Storage Box provides secure storage for your valuables. Made from high-quality materials.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Secure Box', 'Lockable Container', 'Organizer Box'],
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
			images: ['1740826927666-662bf6fd9d6e531c3712284c-lockable-storage-box-medicine-lock-box.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Silicone Stash Container',
			description: 'Silicone Stash Container is perfect for storing small amounts of herbs or concentrates. Heat resistant and easy to clean.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Silicone Storage', 'Compact Container', 'Stash Jar'],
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
			images: ['1742553220292-silicone-stash-container.jpeg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Vacuum Sealed Jar',
			description: 'Vacuum Sealed Jar keeps your herbs in an oxygen-free environment, ensuring maximum freshness.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Vacuum Container', 'Freshness Jar', 'Food Preservation'],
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
			images: ['1740827022735-Vacuum-Sealing-Mason-Jars-saladinajar-7-1.jpg'],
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
	console.log('Storage Container Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
