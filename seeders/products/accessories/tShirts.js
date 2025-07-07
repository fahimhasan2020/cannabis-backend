import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedTshirtsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories8@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'T Shirts' }).select({ _id: 1 });

	const data = [
		{
			name: 'Classic T-Shirt',
			description: 'Classic T-Shirt is made from soft and breathable cotton, perfect for everyday wear.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Casual Wear', 'Basic Tee', 'Cotton Shirt'],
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
			images: ['1740827801539-65ccbe07099a427f6769fb49-kingsted-t-shirts-for-men-pack-royally.jpg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Graphic T-Shirt',
			description: 'Graphic T-Shirt features unique and stylish designs, made from high-quality fabric for comfort.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Printed Tee', 'Art Design', 'Statement Shirt'],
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
			images: ['1740827847807-6366580bbe460c116c626799-romwe-women-39-s-oversized-t-shirt.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'V-Neck T-Shirt',
			description: 'V-Neck T-Shirt offers a stylish and modern look, made from soft and comfortable fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Slim Fit', 'Neckline Style', 'Modern Look'],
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
			images: ['1740827881177-6000199209305.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Long Sleeve T-Shirt',
			description: 'Long Sleeve T-Shirt is perfect for cooler weather, made from soft and durable fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Cool Weather', 'Full Sleeve', 'Layering Piece'],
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
			images: ['1740827944429-Feature.9_02e699db-5cd4-48dc-a5b5-11a9ca97d583.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Pocket T-Shirt',
			description: 'Pocket T-Shirt features a convenient pocket design, made from high-quality and breathable fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Utility Style', 'Chest Pocket', 'Practical Tee'],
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
			images: ['1740827988067-4ace4b40-1f0c-4c61-b805-c3c3639972d1.5c68d747799bb86f70944f6c31385ad8.webp'],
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
	console.log('T-Shirts Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
