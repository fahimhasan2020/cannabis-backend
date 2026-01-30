import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHashRosinProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor2@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hash Rosin' }).select({ _id: 1 });

	const data = [
		{
			name: 'Hash Rosin Coins - Caramel Coffee Crunch',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rosin', 'edible', 'caramel', 'coffee'],
			vendor: vendor._id,
			variants: [
				{
					variantId: '1234567',
					title: '1g Hash Rosin Coins',
					sku: '82995009',
					price: 1,
					inventory: {
						quantity: 163,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '82995009',
					taxCode: 'TAX002'
				}
			],
			images: ['1723019355684-Hash Rosin Coins - Caramel Coffee Crunch.jpeg'],
			discounts: []
		},
		{
			name: 'Hash Rosin Wafer Stix - Milk Chocolate',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rosin', 'edible', 'wafer', 'chocolate'],
			vendor: vendor._id,
			variants: [
				{
					variantId: '1234568',
					title: '1 Pack Wafer Stix',
					sku: '24921789',
					price: 1,
					inventory: {
						quantity: 195,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '24921789',
					taxCode: 'TAX002'
				}
			],
			images: ['1723019449786-de08d75928fd01143c893f1092bdc71a.jpeg'],
			discounts: []
		},
		{
			name: 'Hash Rosin Drops - Mint',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rosin', 'edible', 'drops', 'mint'],
			vendor: vendor._id,
			variants: [
				{
					variantId: '1234569',
					title: '1 Pack Drops',
					sku: '20616491',
					price: 2,
					inventory: {
						quantity: 158,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '20616491',
					taxCode: 'TAX002'
				}
			],
			images: ['1723019543476-Hash Rosin Drops - Mint.jpeg'],
			discounts: []
		},
		{
			name: 'Hash Rosin Drops',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rosin', 'edible', 'drops'],
			vendor: vendor._id,
			variants: [
				{
					variantId: '1234510',
					title: '1 Pack Drops',
					sku: '77340601',
					price: 2,
					inventory: {
						quantity: 101,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '77340601',
					taxCode: 'TAX002'
				}
			],
			images: ['1723019617080-Hash Rosin Drops.jpeg'],
			discounts: []
		},
		{
			name: 'Hash Rosin Chocolate',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rosin', 'edible', 'chocolate'],
			vendor: vendor._id,
			variants: [
				{
					variantId: '1234511',
					title: '1 Bar Chocolate',
					sku: '37114314',
					price: 3,
					inventory: {
						quantity: 160,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1723019758425-Hash Rosin Chocolate.jpeg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('Hash Rosin Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
