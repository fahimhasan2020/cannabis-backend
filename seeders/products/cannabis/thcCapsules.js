import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { CannabisProductModel } from '../../../models/CannabisProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedThcCapsulesProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'vendor7@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'THC Capsules' }).select({ _id: 1 });

	const data = [
		{
			name: 'THC Capsules',
			description:
				'Cupiditas stultus solum strenuus aranea capillus tenus conventus deficio autem. Usque caterva subnecto vinum cariosus crustulum. Caute brevis cito paens alveus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['THC', 'capsules', 'wellness'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Capsules',
					sku: '65987797',
					price: 179,
					inventory: {
						quantity: 118,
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
					barcode: '65987797',
					taxCode: 'TAX002'
				}
			],
			images: ['1723016154318-THC Capsules.jpeg'],
			discounts: []
		},
		{
			name: 'High THC Capsules',
			description: 'Aduro sumptus vespillo. Curriculum decumbo ciminatio color. Blanditiis blanditiis summopere voluptatibus claudeo.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['high THC', 'capsules', 'wellness'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Capsules',
					sku: '43258016',
					price: 161,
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
					barcode: '43258016',
					taxCode: 'TAX002'
				}
			],
			images: ['1723016269974-sg-10mg-thc-capsules.jpeg'],
			discounts: []
		},
		{
			name: 'Solventless THC Capsules',
			description:
				'Comitatus angustus quidem adiuvo ager statua verbera. Correptius sum adsum utique thorax sed nobis at accommodo tibi. Textor suspendo temporibus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['solventless', 'THC', 'capsules', 'wellness'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Capsules',
					sku: '98832474',
					price: 195,
					inventory: {
						quantity: 191,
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
					barcode: '98832474',
					taxCode: 'TAX002'
				}
			],
			images: ['1723016369354-Solventless THC Capsules.jpeg'],
			discounts: []
		},
		{
			name: 'THC Capsules (90 Pack)',
			description:
				'Amissio eveniet amicitia. Civitas turba vitium allatus deprimo auctor repellat subnecto arma derideo. Uredo ceno callide urbanus tamen.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['THC', 'capsules', '90 pack', 'wellness'],
			vendor: vendor._id,
			variants: [
				{
					title: '90 Pack Capsules',
					sku: '43771289',
					price: 158,
					inventory: {
						quantity: 166,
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
					barcode: '43771289',
					taxCode: 'TAX002'
				}
			],
			images: ['1723016154318-THC Capsules.jpeg'],
			discounts: []
		},
		{
			name: 'Natural Full Spectrum Capsules',
			description:
				'Acidus triumphus dolore dolore in vobis adflicto versus nesciunt. Contabesco tribuo thalassinus volva subiungo vigilo denuo acervus. Subseco tepidus adulatio deduco caecus.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['full spectrum', 'capsules', 'natural', 'wellness'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Capsules',
					sku: '08358803',
					price: 189,
					inventory: {
						quantity: 120,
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
					barcode: '08358803',
					taxCode: 'TAX002'
				}
			],
			images: ['1723016523867-New-CBD-Cap-3.jpg'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await CannabisProductModel(item).save();
		})
	);
	console.log('THC Capsules Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
