import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedLandRacesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Land race Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: 'Perfect Score',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['perfect score', 'premium', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Perfect Score',
					sku: '82995009',
					price: 170,
					inventory: {
						quantity: 163,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '82995009',
					taxCode: 'TAX002'
				}
			],
			images: ['1723033903051-perfect_score.jpg'],
			discounts: []
		},
		{
			name: 'Durban Poison',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['durban poison', 'sativa', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Durban Poison',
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
			images: ['1723033928109-durban_poison.webp'],
			discounts: []
		},
		{
			name: 'Blue Cheese',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['blue cheese', 'indica', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Blue Cheese',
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
			images: ['1723033967244-blue_cheese.jpg'],
			discounts: []
		},
		{
			name: 'Space Cake',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['space cake', 'hybrid', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Space Cake',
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
			images: ['1723033994641-space_cake.webp'],
			discounts: []
		},
		{
			name: 'Reefer-Ready Indiana BG',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['reefer-ready', 'indiana bg', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Reefer-Ready Indiana BG',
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
			images: ['1723034062483-reefer_ready.webp'],
			discounts: []
		}
	];

	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Land Races Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
