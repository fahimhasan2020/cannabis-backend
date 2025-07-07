import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedRollingPaperProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories2@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Rolling Papers' }).select({ _id: 1 });

	const data = [
		{
			name: 'Classic Rolling Papers',
			description: 'Classic Rolling Papers are made from natural materials, offering a smooth and even burn.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Thin Rolling Papers', 'Natural Rolling Papers', 'Classic Smoking Papers'],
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
			images: ['1740826585070-b263b57ac1ac0c6a7d5549f3c72da4d7.jpg_720x720q80.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Hemp Rolling Papers',
			description: 'Hemp Rolling Papers are eco-friendly and provide a clean and pure smoking experience.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Eco-Friendly Papers', 'Hemp Smoking Papers', 'Sustainable Rolling Papers'],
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
			images: ['1742553372760-hemp-rolling-paper.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Rice Rolling Papers',
			description: 'Rice Rolling Papers are ultra-thin and offer a slow and even burn, perfect for a longer smoke.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Lightweight Rolling Papers', 'Rice Smoking Papers', 'Slow-Burning Papers'],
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
			images: ['1740826675489-61dSFg4jAML._AC_UF1000,1000_QL80_.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Flavored Rolling Papers',
			description: 'Flavored Rolling Papers add a touch of flavor to your smoke, available in various delicious flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Fruit Flavored Papers', 'Scented Rolling Papers', 'Flavored Smoking Papers'],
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
			images: ['1740826720200-colors_742a0949-7abf-49c2-a04c-7cc1759c73c3.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Pre-Rolled Cones',
			description: 'Pre-Rolled Cones are convenient and easy to use, providing a consistent and hassle-free smoking experience.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Ready-to-Roll Cones', 'Pre-Made Cones', 'Easy Roll Cones'],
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
			images: ['1740826766199-Sativa-Red-Tip-Pre-Rolled-Designer-Multipack-Cone-1000px__92831.jpg'],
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
	console.log('Rolling Paper Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
