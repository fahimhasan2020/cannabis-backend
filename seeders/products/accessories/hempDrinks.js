import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHempDrinksProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hemp Drinks' }).select({ _id: 1 });

	const data = [
		{
			name: 'CBD Infused Water',
			description: 'Stay hydrated with CBD Infused Water. Each bottle contains 10 mg of CBD. Refreshing and perfect for any time of day.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Water Benefits', 'Hydration with CBD', 'CBD-Enhanced Water'],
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
			images: ['1740823799906-0x0.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Kombucha',
			description: 'CBD Kombucha is a delicious fermented tea with the added benefits of 15 mg of CBD per bottle. Available in various flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Kombucha Drink', 'Probiotic CBD Drink', 'Kombucha with CBD'],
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
			images: ['1740823866743-636148011_0_640x640.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Infused Tea',
			description:
				'Relax with CBD Infused Tea, containing 10 mg of CBD per serving. Perfect for winding down in the evening. Available in green and chamomile flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Tea Benefits', 'Relaxing CBD Tea', 'Herbal CBD Tea'],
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
			images: ['1740823924496-images.jpeg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Energy Drink',
			description:
				'CBD Energy Drink combines the boost of caffeine with the calming effects of 20 mg of CBD. Ideal for staying alert and focused. Available in citrus flavor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Energy Boost', 'Natural Energy Drink', 'CBD Focus Drink'],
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
			images: ['1740824000527-608.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Infused Smoothie',
			description: 'Enjoy a healthy and delicious CBD Infused Smoothie with 15 mg of CBD per bottle. Available in berry and tropical flavors.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Smoothie Recipe', 'Healthy CBD Smoothie', 'Refreshing CBD Drink'],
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
			images: ['1740824136841-MRGC6VBUTBN6XPOIWF4UKUTNVU.jpg'],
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
	console.log('Hemp Drinks Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
