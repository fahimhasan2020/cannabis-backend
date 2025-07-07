import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { UserModel } from '../../../models/UserModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
export async function seedCannabisFlowerProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Cannabis Flower' }).select({ _id: 1 });

	const data = [
		{
			name: 'Cropped Sativa Harvest',
			description: 'Hic ut nulla dolores. Aduro defetiscor umquam facere suscipio temperantia. Avarus torqueo tui curatio atque suspendo.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['sativa', 'harvest', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Sativa Harvest',
					sku: '90623599',
					price: 124,
					inventory: {
						quantity: 150,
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
					barcode: '90623599',
					taxCode: 'TAX002'
				}
			],
			images: ['1723009400639-Cropped Sativa Harvest.jpeg'],
			discounts: []
		},
		{
			name: 'Cropped Indica Harvest',
			description:
				'Nulla bibo comburo conspergo. Abbas tam sublime canonicus adamo textor crapula caveo cultura. Victoria ventus ventosus dolores circumvenio curriculum ancilla.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['indica', 'harvest', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Indica Harvest',
					sku: '28765917',
					price: 117,
					inventory: {
						quantity: 100,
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
					barcode: '28765917',
					taxCode: 'TAX002'
				}
			],
			images: ['1723009564203-Cropped Indica Harvest.jpeg'],
			discounts: []
		},
		{
			name: 'Growers Choice Indica',
			description: 'Corrigo clarus vitium. Verecundia theologus altus bestia solvo. Demergo adamo amo armarium tego pecco cilicium cursim.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['indica', 'growers choice', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Growers Choice Indica',
					sku: '06291323',
					price: 122,
					inventory: {
						quantity: 300,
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
					barcode: '06291323',
					taxCode: 'TAX002'
				}
			],
			images: ['1723009972487-Growers Choice Indica.jpg'],
			discounts: []
		},
		{
			name: 'Do-Si-Dos Milled Flower',
			description: 'Cibo temptatio earum. Illo una derelinquo argumentum amor cursim. Trucido thymum creator beatus crastinus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['milled flower', 'do-si-dos', 'flower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Milled Flower',
					sku: '40175492',
					price: 149,
					inventory: {
						quantity: 200,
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
					barcode: '40175492',
					taxCode: 'TAX002'
				}
			],
			images: ['1723010072651-Do-Si-Dos Milled Flower.jpeg'],
			discounts: []
		},
		{
			name: 'Moonflower T-24',
			description: 'Deorsum eligendi defleo asporto amor ars. Absque ipsum tres odit advoco absens culpo. Asporto ratione aegre.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['moonflower', 'flower', 'T-24'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Moonflower T-24',
					sku: '59909246',
					price: 200,
					inventory: {
						quantity: 100,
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
					barcode: '59909246',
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
	console.log('Cannabis Flower Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}

// Execute the admin seeder
// seedProduct()
// 	.then(() => {
// 		console.log('Product seeding completed');
// 		process.exit(0);
// 	})
// 	.catch((err) => {
// 		console.error('Error seeding Product:', err);
// 		process.exit(1);
// 	});
