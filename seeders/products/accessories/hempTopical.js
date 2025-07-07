import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedHempTopicalProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Hemp Topical' }).select({ _id: 1 });

	const data = [
		{
			name: 'CBD Healing Balm',
			description: 'CBD Healing Balm is perfect for moisturizing and healing dry or irritated skin. Contains 300 mg of CBD.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Skin Repair', 'Moisturizing Balm', 'Calming Relief'],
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
			images: ['1740824982174-CBD-Healing-Balm-600x720.webp'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Massage Oil',
			description: 'CBD Massage Oil is ideal for a relaxing massage experience. Infused with 250 mg of CBD.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Relaxation Oil', 'Aromatherapy', 'Muscle Relaxation'],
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
			images: ['1740825016995-hw-massageoil-10000mg-1l-1-convert.io_-scaled-1.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Face Cream',
			description: 'CBD Face Cream helps rejuvenate and hydrate the skin, containing 200 mg of CBD. Suitable for all skin types.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Vape Cartridge', 'Blue Raspberry', '510 Thread'],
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
			images: ['1740825060635-7975afa7b0c7a618336f4ff10c51ccc2df79177c_7640176782688_bi_CBD_Face_Cream_Dolocan.avif'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'CBD Lip Balm',
			description: 'CBD Lip Balm provides long-lasting moisture and protection for your lips, with 50 mg of CBD.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD Flower', 'High Quality', 'Natural Hemp'],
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
			images: ['1740825107715-nourishing-lip-balm-with-natural-hemp-oil-with-cbd.jpg'],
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
	console.log('Hemp Topical Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
