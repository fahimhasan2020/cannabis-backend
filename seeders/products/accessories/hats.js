import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHatsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories5@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hats' }).select({ _id: 1 });

	const data = [
		{
			name: 'Baseball Cap',
			description: 'Baseball Cap is stylish and comfortable, perfect for everyday wear. Adjustable strap for a perfect fit.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Baseball Cap', 'Adjustable cap', 'Casual cap'],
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
			images: ['1740823492504-Wool-Baseball-Cap-for-Men-in-Brown.avif'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Beanie Hat',
			description: 'Beanie Hat is warm and cozy, perfect for cold weather. Made from soft and stretchy fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Beanie Hat', 'Knit hat', 'Stretch beanie'],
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
			images: ['1740823549481-71V-s8ZreUL._AC_SL1500_.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Snapback Hat',
			description: 'Snapback Hat features a flat brim and adjustable strap, offering a stylish and modern look.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Snapback cap', 'Flat brim hat', 'Adjustable snapback'],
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
			images: ['1740823605972-abfec3d533fe0cdd9506c54f49eea77e.jpg_720x720q80.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Bucket Hat',
			description: 'Bucket Hat is perfect for sunny days, offering style and protection from the sun. Made from lightweight fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Bucket Hat', 'Foldable hat', 'Sun protection hat'],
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
			images: ['1740823641749-61H1PKAjouL._AC_SL1500_.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Trucker Hat',
			description: 'Trucker Hat features a mesh back for breathability and a snapback closure for a comfortable fit.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Trucker Hat', 'Vintage cap', 'Classic trucker'],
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
			images: ['1740823692189-65cc503541c6ed6c0545e305-trucker-hat-mesh-cap-solid-colors.jpg'],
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
	console.log('Hats Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
