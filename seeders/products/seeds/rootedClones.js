import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedRootedClonesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Rooted Clones' }).select({ _id: 1 });

	const data = [
		{
			name: 'Apple Truffle Breath - Feminized',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['apple truffle breath', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
			images: ['1723033485223-apple_truffle.jpg'],
			discounts: []
		},
		{
			name: 'Modified Kush Mints - Feminized Seeds',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['modified kush mints', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
			images: ['1723028006030-kush_mints.jpg'],
			discounts: []
		},
		{
			name: 'Tangerine Truffle Breath - Feminized Seeds',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['tangerine truffle breath', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
			images: ['1723033427605-tangerine_truffle.jpg'],
			discounts: []
		},
		{
			name: 'Modified Animal Cookies - Feminized',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['modified animal cookies', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
			images: ['1723033450842-animal_cookie.jpg'],
			discounts: []
		}
	];

	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Rooted Clones Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
