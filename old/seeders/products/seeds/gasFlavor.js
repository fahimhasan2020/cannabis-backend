import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedGasFlavorProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed3@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Gas Flavor Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: 'Gorilla Berry',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['gorilla berry', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Gorilla Berry',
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
			images: ['1723036338868-gorilla_berry.webp'],
			discounts: []
		},
		{
			name: 'Quickies Gorilla Berry Pre-Roll',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['gorilla berry', 'pre-roll', 'quickies'],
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
			images: ['1723036376962-gorilla_berry_roll.webp'],
			discounts: []
		},
		{
			name: 'Upside Down Cake',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['upside down cake', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Upside Down Cake',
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
			images: ['1723036404557-upside_down_cake.jpg'],
			discounts: []
		},
		{
			name: 'Triple Burger Live Resin 510 Thread Cartridge',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['triple burger', 'live resin', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
					sku: '24921789',
					price: 166,
					inventory: {
						quantity: 195,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '24921789',
					taxCode: 'TAX002'
				}
			],
			images: ['1723036427653-triple_burger.jpg'],
			discounts: []
		},
		{
			name: 'Triple Burger Pre-Roll',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['triple burger', 'pre-roll'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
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
			images: ['1723036466661-triple_burger_roll.webp'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Gas Flavor Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
