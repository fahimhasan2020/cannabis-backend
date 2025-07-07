import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedFruitFlavorProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed2@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Fruit Flavor Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: 'Caps Junky',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['caps junky', 'flower'],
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
			tags: ['caps junky', 'pre-roll'],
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
			name: 'Cherry Boat Pre-Roll',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['cherry boat', 'pre-roll'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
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
			images: ['1723036677924-cherry_boat.webp'],
			discounts: []
		},
		{
			name: 'Liquid Diamond Seedless Grape 510 Thread Cartridge',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['liquid diamond', 'seedless grape', '510 thread', 'cartridge'],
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
			images: ['1723036734408-liquid_diamond.webp'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Fruit Flavor Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
