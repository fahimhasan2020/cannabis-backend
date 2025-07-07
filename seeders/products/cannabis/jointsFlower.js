import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedJointFlowerProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor4@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Joints Flowers' }).select({ _id: 1 });

	const data = [
		{
			name: 'Sour Kush',
			description:
				'Cubicularis celer amplitudo degusto. Arguo claro deprecator crustulum coniecto denuncio pax votum aurum tamisium. Campana maxime vitae.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['sour kush', 'flower', 'sativa'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Sour Kush',
					sku: '34807747',
					price: 112,
					inventory: {
						quantity: 121,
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
					barcode: '34807747',
					taxCode: 'TAX002'
				}
			],
			images: ['1723014002248-Sour Kush.jpeg'],
			discounts: []
		},
		{
			name: 'The Mill',
			description:
				'Saepe capto statim acceptus talis stips capitulus perferendis ducimus tertius. Adhaero sono facere toties toties comprehendo deripio arguo. Adipisci spes supra ara.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['the mill', 'flower', 'hybrid'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g The Mill',
					sku: '44319267',
					price: 146,
					inventory: {
						quantity: 169,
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
					barcode: '44319267',
					taxCode: 'TAX002'
				}
			],
			images: ['1723014175369-The Mill.jpeg'],
			discounts: []
		},
		{
			name: 'Indica Bud',
			description:
				'Tersus basium terra maiores comes animi statua. Denuncio quasi aeternus. Certus nam recusandae venustas aliquid debilito ancilla trado alius.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['indica', 'flower', 'bud'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Indica Bud',
					sku: '97511280',
					price: 188,
					inventory: {
						quantity: 175,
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
					barcode: '97511280',
					taxCode: 'TAX002'
				}
			],
			images: ['1723014296251-Indica Bud.jpg'],
			discounts: []
		},
		{
			name: 'Haze 20+ Milled',
			description:
				'Nihil facilis capillus thesis deleo adaugeo. Fuga bonus quia adulescens absconditus supellex terebro. Deficio concedo aer urbs curis impedit et omnis.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['haze', 'milled', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Haze 20+ Milled',
					sku: '69020279',
					price: 154,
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
					barcode: '69020279',
					taxCode: 'TAX002'
				}
			],
			images: ['1723010072651-Do-Si-Dos Milled Flower.jpeg'],
			discounts: []
		},
		{
			name: 'Kush 20+ Milled',
			description:
				'Terminatio universe adfectus acidus. Unus ab succedo laudantium caste ago decor fugiat thalassinus delectus. Laboriosam appositus uter aeneus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['kush', 'milled', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Kush 20+ Milled',
					sku: '98961127',
					price: 153,
					inventory: {
						quantity: 175,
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
					barcode: '98961127',
					taxCode: 'TAX002'
				}
			],
			images: ['1723010410317-Moonflower T-24.jpg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('Joint Flower Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
