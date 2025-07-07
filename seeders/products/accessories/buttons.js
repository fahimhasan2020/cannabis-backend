import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedButtonsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories3@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Button Ups' }).select({ _id: 1 });

	const data = [
		{
			name: 'Casual Button-Up Shirt',
			description: 'Casual Button-Up Shirt is perfect for a relaxed and stylish look. Made from breathable cotton.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Casual Shirts', 'Button-Up Style', 'Relaxed Fit'],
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
			images: [
				'1740822573486-Odeerbi-Mens-Shirts-Cotton-Shirts-Fashion-Vacation-Solid-Color-Cotton-Linen-Double-Pocket-2024-Casual-Short-Sleeves-Light-Blue_7fc7a896-0f26-49a8-949e-8eb7937d7982.fe69019ebcf473d2a860f432c686f319.webp'
			],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Formal Button-Up Shirt',
			description: 'Formal Button-Up Shirt is ideal for business or formal occasions. Made from premium fabric for a sharp look.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Formal Shirts', 'Button-Up Shirts', 'Office Shirts'],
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
			images: ['1740822637066-Men-s-Long-Sleeve-Casual-Twill-Shirt-Solid-Business-Formal-Button-up-Dress-Shirts.avif'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Flannel Button-Up Shirt',
			description: 'Flannel Button-Up Shirt is warm and comfortable, perfect for cooler weather. Made from soft flannel fabric.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Button-Up Style', 'Relaxed Fit', 'Flannel Shirts'],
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
			images: ['1740822686607-flannel-everyday-shirt-ozark-plaid-flannel-shirt-44753354621226.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Denim Button-Up Shirt',
			description: 'Denim Button-Up Shirt is rugged and stylish, made from durable denim fabric. Perfect for a casual look.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Denim Button-Up Shirt', 'Relaxed Fit', 'Button-Up Style'],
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
			images: ['1740822726537-DEEN-Indigo-Dark-Blue-Denim-Shirt-28-Front.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Linen Button-Up Shirt',
			description: 'Linen Button-Up Shirt is lightweight and breathable, perfect for warm weather. Made from high-quality linen.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Linen Button-Up Shirt', 'Relaxed Fit', 'Button-Up Style'],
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
			images: ['1740822769884-658f19653d48a166023bcd92-jekaoyi-mens-casual-long-sleeve-cotton.jpg'],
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
	console.log('Buttons Up Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
