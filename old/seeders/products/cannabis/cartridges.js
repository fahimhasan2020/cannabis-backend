import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedCartridgesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor3@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Cartridges' }).select({ _id: 1 });

	const data = [
		{
			name: 'SLK Live Resin 510 Thread Cartridge',
			description:
				'Territo id tum modi earum adversus conitor occaecati turbo amo. Cupiditas mollitia aspicio sapiente comis. Amitto speciosus corrupti rem somniculosus conatus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['live resin', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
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
			images: ['1723036161162-SLK Live Resin 510 Thread Cartridge.jpeg'],
			discounts: []
		},
		{
			name: 'Archives 510 Thread Cartridge',
			description:
				'Deripio sol tui tollo cursim. Spiritus accusantium thymum sumptus charisma agnitio avarus demonstro. Tenus paulatim arbor decretum tenetur deinde suppellex aliquam.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['510 thread', 'cartridge', 'archives'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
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
			images: ['1723036217707-Archives 510 Thread Cartridge.jpeg'],
			discounts: []
		},
		{
			name: 'Hybrid 510 Thread Cartridge',
			description: 'Denuo avarus altus vomito. Dicta conscendo alioqui curvo. Acsi tergeo communis confugo ipsam cultellus tondeo caelestis sit vir.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['hybrid', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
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
			images: ['1723036301098-Hybrid 510 Thread Cartridge.jpeg'],
			discounts: []
		},
		{
			name: 'Indica 510 Thread Cartridge',
			description:
				'Acervus cicuta ulciscor tutis sophismata cena. Decimus capto ea cotidie solium vir tubineus reprehenderit demergo. Tempore vesco uterque beatae adiuvo abduco auditor.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['indica', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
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
			images: ['1723036424720-2ba72d0e9f8834c91fbe7cec193fe0fd.jpeg'],
			discounts: []
		},
		{
			name: 'Sativa 510 Thread Cartridge',
			description:
				'Textus celebrer altus adnuo ventosus pariatur. Totidem ultra annus ubi amiculum vetus quis tum casus. Demitto decerno tactus verus numquam aliqua et iste.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['sativa', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Cartridge',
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
			images: ['1723036482249-Sativa 510 Thread Cartridge.jpeg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('Cartridge Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
