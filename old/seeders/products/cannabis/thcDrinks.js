import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedThcDrinksProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor8@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'THC Drinks' }).select({ _id: 1 });

	const data = [
		{
			name: 'Orange Kush',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['orange kush', 'flower', 'indica'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Orange Kush',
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
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '82995009',
					taxCode: 'TAX002'
				}
			],
			images: ['1723033919484-Orange Kush.jpeg'],
			discounts: []
		},
		{
			name: 'Black Cherry Rapid Seltzer',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['black cherry', 'seltzer', 'beverage'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Can',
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
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '24921789',
					taxCode: 'TAX002'
				}
			],
			images: ['1723033983450-3466aee827c24147673bf45726b83a7a.jpeg'],
			discounts: []
		},
		{
			name: 'Key Lime Rapid Seltzer',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['key lime', 'seltzer', 'beverage'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Can',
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
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '20616491',
					taxCode: 'TAX002'
				}
			],
			images: ['1723034044666-Key Lime Rapid Seltzer.jpeg'],
			discounts: []
		},
		{
			name: 'Rays Strawberry Lemonade',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['strawberry lemonade', 'beverage', 'rays'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Bottle',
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
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '77340601',
					taxCode: 'TAX002'
				}
			],
			images: ['1723034122764-Rays Strawberry Lemonade.jpeg'],
			discounts: []
		},
		{
			name: 'Rays Huckleberry Lemonade',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['huckleberry lemonade', 'beverage', 'rays'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Bottle',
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
					thc: '1',
					packageSize: '1',
					dosageAmount: '10 mg',
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1723034190564-Rays Huckleberry Lemonade.jpeg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('THC Drinks Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
