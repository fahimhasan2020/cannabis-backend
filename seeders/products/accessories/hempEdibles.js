import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHempEdiblesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hemp Edibles' }).select({ _id: 1 });

	const data = [
		{
			name: 'CBD Gummies',
			description: 'Delicious CBD Gummies perfect for on-the-go relief. Each gummy contains 10 mg of CBD. Available in a variety of flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD edibles', 'CBD gummy bears', 'CBD candy'],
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
			images: ['1742552785799-CBD Gummies.jpeg'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Infused Chocolate',
			description: 'Rich and creamy CBD Infused Chocolate, with 25 mg of CBD per piece. Perfect for a relaxing treat.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD chocolate bars', 'CBD dark chocolate', 'CBD treats'],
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
			images: ['1740824300643-6_truffleschoc-convert.io_.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Honey Sticks',
			description:
				'CBD Honey Sticks are a sweet and healthy way to enjoy the benefits of CBD. Each stick contains 10 mg of CBD. Perfect for tea or on its own.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD honey straws', 'CBD-infused honey', 'Organic CBD honey'],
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
			images: ['1740824341386-Capture.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Protein Bars',
			description:
				'CBD Protein Bars are a perfect post-workout snack, with 20 mg of CBD and 15 grams of protein per bar. Available in chocolate and peanut butter flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD energy bars', 'CBD snack bars', 'Protein CBD bars', 'Healthy CBD bars'],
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
			images: ['1740824392571-TheAfterBar_Lead.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Infused Coffee',
			description:
				'Start your day with CBD Infused Coffee. Each cup contains 20 mg of CBD for a calm and focused start to your day. Rich, smooth flavor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD coffee beans', 'CBD brew', 'CBD morning blend', 'Relaxing CBD coffee'],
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
			images: ['1740824437307-B077P.jpg'],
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
	console.log('Hemp Edibles Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
