import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedThcTopicalProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor4@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'THC Topical' }).select({ _id: 1 });

	const data = [
		{
			name: 'Warming Deep Tissue Stick',
			description:
				'Territo id tum modi earum adversuRoyal s conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['warming', 'deep tissue', 'stick', 'topical'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Stick',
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
			images: ['1723017321117-Warming Deep Tissue Stick.jpeg'],
			discounts: []
		},
		{
			name: '1:1 Relief Stick',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['1:1', 'relief', 'stick', 'topical'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Stick',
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
			images: ['1723017401449-1:1 Relief Stick.jpeg'],
			discounts: []
		},
		{
			name: 'Muscle THC Body Cream',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['muscle', 'THC', 'body cream', 'topical'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cream',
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
			images: ['1723017477956-Muscle THC Body Cream.jpeg'],
			discounts: []
		},
		{
			name: 'Transdermal CBD Cream with Cooling',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['transdermal', 'CBD', 'cooling', 'cream', 'topical'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cream',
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
			images: ['1723017547703-Transdermal CBD Cream with Cooling.jpeg'],
			discounts: []
		},
		{
			name: 'Royal Repair',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['royal repair', 'topical'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Product',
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
			images: ['1723017627460-Royal Repair.jpeg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('Thc Topical Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
