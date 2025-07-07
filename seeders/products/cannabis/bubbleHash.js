import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedBubbleHashProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });

	const category = await CategoryModel.findOne({ name: 'Bubble Hash' }).select({ _id: 1 });

	const data = [
		{
			name: 'Bubble Hash Infused Pre-Roll',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubble hash', 'pre-roll', 'infused'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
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
			images: ['1723018604868-Bubble Hash Infused Pre-Roll.jpeg'],
			discounts: []
		},
		{
			name: 'Bubble Hash Infused Pre-Roll',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubble hash', 'pre-roll', 'infused'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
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
			images: ['1723018715873-b018fd60968dcdb9ebed54ad164ecf3c.jpeg'],
			discounts: []
		},
		{
			name: 'SuperNova Bubble Hash Infused Slim Joints',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubble hash', 'slim joints', 'infused', 'supernova'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Slim Joints',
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
			images: ['1723018811279-SuperNova Bubble Hash Infused Slim Joints.jpeg'],
			discounts: []
		},
		{
			name: 'Purple Slurricane Bubble Hash Infused Pre-Rolled Joints',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubble hash', 'pre-rolled', 'infused', 'purple slurricane'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Pre-Rolled Joints',
					sku: '77340601',
					price: 3,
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
			images: ['1723018977305-Purple Slurricane Bubble Hash Infused Pre-Rolled Joints.jpeg'],
			discounts: []
		},
		{
			name: '"Hat-trick" Bubble Hash Infused Pre-Roll',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubble hash', 'pre-roll', 'infused', 'hat-trick'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pre-Roll',
					sku: '37114314',
					price: 1,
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
			images: ['1723019139015-abc.jpeg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			// await CannabisProductModel.findOneAndUpdate({ name: item.name }, item, { runValidators: true, upsert: true, new: true });
			await CannabisProductModel(item).save();
		})
	);
	console.log('Hash Rosin Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
