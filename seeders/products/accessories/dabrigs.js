import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedDabRingsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories4@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Storage Containers' }).select({ _id: 1 });

	const data = [
		{
			name: 'Mini Dab Rig',
			description: 'Mini Dab Rig is compact and portable, perfect for on-the-go use. Made from high-quality glass.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Mini Dab Rig', 'Portable Dab Rig', 'Compact Dab Rig'],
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
			images: ['1740822820795-Claude1_600x.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Silicone Dab Rig',
			description: 'Silicone Dab Rig is durable and easy to clean. Perfect for everyday use and travel.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Silicone Dab Rig', 'Portable Dab Rig', 'Compact Dab Rig'],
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
			images: ['1740822859343-EY-RIG2-Rasta.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Recycler Dab Rig',
			description: 'Recycler Dab Rig provides smooth and flavorful hits with its advanced filtration system.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Recycler Dab Rig', 'Portable Dab Rig', 'Compact Dab Rig'],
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
			images: ['1740823340169-afm-recycler-gray_700x.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Electric Dab Rig',
			description: 'Electric Dab Rig offers precise temperature control for the perfect dabbing experience. Easy to use and clean.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Electric Dab Rig', 'Portable Dab Rig', 'Compact Dab Rig'],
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
			images: ['1740823387793-ripper-e-rig-for-herbs-dabs.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Glass Dab Rig',
			description: 'Glass Dab Rig is handcrafted and features a beautiful design. Delivers smooth and potent hits.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Glass Dab Rig', 'Portable Dab Rig', 'Compact Dab Rig'],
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
			images: ['1740823437615-perfect-dab-rig-teal_1200x1599.jpg'],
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
	console.log('Dab Rigs Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
