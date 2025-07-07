import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHempPetsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hemp Pets' }).select({ _id: 1 });

	const data = [
		{
			name: 'Calming CBD Pet Chews',
			description:
				'Calming CBD Pet Chews are perfect for reducing anxiety and promoting relaxation in pets. Each chew contains 5 mg of CBD. Suitable for all pet sizes.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD for pets', 'Calming pet chews', 'CBD dog chews', 'CBD cat chews'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Shatter',
					sku: 'SHG1',
					price: 39.99,
					inventory: {
						quantity: 50,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210001',
					taxCode: 'TAX002'
				}
			],
			images: ['1740824488791-BaileysCBD_CalmingCBDYummies__30Count_24ef1e90-3adb-499b-ba70-2066ecd11e2b_2000x.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: '500mg CBD Oil for Pets',
			description:
				'500mg CBD Oil for Pets helps in managing pain, anxiety, and overall wellness. Safe and effective for dogs and cats. Administer orally as per weight instructions.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD oil pets', 'Pet CBD oil', '500mg CBD oil'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Diamonds',
					sku: 'LRD1',
					price: 59.99,
					inventory: {
						quantity: 75,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210002',
					taxCode: 'TAX002'
				}
			],
			images: ['1740824534863-Cure-by-Design-500-gms-CBD-Hemp-Oil-for-Dogs-Cats-30-ml.jpg'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Pet Relief CBD Spray',
			description:
				"Pet Relief CBD Spray is an easy-to-use, fast-acting spray for pets. Each spray contains 2 mg of CBD. Helps alleviate pain and anxiety. Apply directly to pet's food or water.",
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD spray pets', 'Pet relief spray', 'CBD pet spray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Crumble',
					sku: 'CRW1',
					price: 34.99,
					inventory: {
						quantity: 60,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210003',
					taxCode: 'TAX002'
				}
			],
			images: ['1742552925155-pet-relied-cbd-spray.jpg'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Dog Treats',
			description:
				'Delicious and nutritious, CBD Dog Treats are infused with 10 mg of CBD per treat. Perfect for helping dogs manage anxiety and pain.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD dog snacks', 'Dog CBD treats', 'Calming dog treats'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Terp Sauce',
					sku: 'TSA1',
					price: 54.99,
					inventory: {
						quantity: 40,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210004',
					taxCode: 'TAX002'
				}
			],
			images: ['1740824647089-BaileysCBD_CalmingCBDYummies__30CountExtraStrength_2d4dc314-6f0a-4bd1-a8ed-ce6de7c90108_2000x.webp'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Cat Treats',
			description:
				'CBD Cat Treats are a perfect way to help your feline friend manage stress and improve overall well-being. Each treat contains 5 mg of CBD.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD cat snacks', 'Cat CBD treats', 'Calming cat treats', 'CBD for cats'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Budder',
					sku: 'BDR1',
					price: 44.99,
					inventory: {
						quantity: 70,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210005',
					taxCode: 'TAX002'
				}
			],
			images: ['1740824700409-images (1).jpeg'],
			discounts: [
				{
					code: 'BUDDER10',
					value: 10,
					type: 'percentage'
				}
			]
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await AccessoriesProductModel(item).save();
		})
	);
	console.log('Hemp Pets Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
