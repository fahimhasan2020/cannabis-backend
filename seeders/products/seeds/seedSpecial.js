import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedSpecialProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Seed Specials' }).select({ _id: 1 });

	const data = [
		{
			name: 'London Pound Mints',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['london pound mints', 'flower', 'premium'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g London Pound Mints',
					sku: '77340601',
					price: 135,
					inventory: {
						quantity: 101,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '77340601',
					taxCode: 'TAX002'
				}
			],
			images: ['1723035796607-london_pounds.webp'],
			discounts: []
		},
		{
			name: 'Caps Junky',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['caps junky', 'flower', 'premium'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Caps Junky',
					sku: '37114314',
					price: 150,
					inventory: {
						quantity: 160,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1723035689328-caps_junky.jpg'],
			discounts: []
		},
		{
			name: 'Caps Junky Pre-Roll',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['caps junky', 'pre-roll', 'convenient'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
					sku: '37114314',
					price: 150,
					inventory: {
						quantity: 160,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1723035717390-caps_junky_roll.jpg'],
			discounts: []
		},
		{
			name: 'CAP JUNKY JEALOUSY',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['caps junky jealousy', 'flower', 'premium'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Caps Junky Jealousy',
					sku: '20616491',
					price: 164,
					inventory: {
						quantity: 158,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '20616491',
					taxCode: 'TAX002'
				}
			],
			images: ['1723035740940-caps_junky_jealous.jpg'],
			discounts: []
		},
		{
			name: 'Apple Fritter',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['apple fritter', 'flower', 'premium'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Apple Fritter',
					sku: '37114314',
					price: 150,
					inventory: {
						quantity: 160,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1723034876581-apple_fritter.jpg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Seed Special Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
