import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedPipesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories9@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Pipes Glass/Metal' }).select({ _id: 1 });

	const data = [
		{
			name: 'Glass Hand Pipe',
			description: 'Glass Hand Pipe is crafted from high-quality borosilicate glass, providing smooth hits and durability.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Glass Pipe', 'Hand Pipe', 'Smoking Accessory'],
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
			images: ['1740826289349-smokea-8-glass-hand-pipe-28321247461478_1400x.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Metal Pipe',
			description: 'Metal Pipe is compact and durable, perfect for on-the-go use. Easy to clean and maintain.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Metal Smoking Pipe', 'Durable Pipe', 'Portable Pipe'],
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
			images: ['1740826384122-galvanized-the-plumber-s-choice-galvanized-pipe-1248pgl-64_600.avif'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Silicone Hand Pipe',
			description: 'Silicone Hand Pipe is virtually indestructible and easy to clean. Perfect for everyday use and travel.',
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
			images: ['1740826434182-LuvBuds_HP-SIL-HCP4.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Steamroller Pipe',
			description: 'Steamroller Pipe delivers powerful hits with its unique design. Made from high-quality glass.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Steamroller', 'Strong Hit', 'Glass Pipe'],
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
			images: ['1740826473821-grav-r-classic-steamroller-3_1200x1200_crop_center.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Wooden Pipe',
			description: 'Wooden Pipe offers a classic smoking experience with its handcrafted design. Durable and easy to use.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Wood Pipe', 'Classic Pipe', 'Natural Material'],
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
			images: ['1740826535395-51aUNXD1uyL._AC_UF1000,1000_QL80_.jpg'],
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
	console.log('Pipes Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
