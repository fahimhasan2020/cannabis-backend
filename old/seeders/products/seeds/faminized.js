import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedFaminizedSeedsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Feminized Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: 'Larry OG Feminised Seeds',
			description: `As the offspring of the almighty OG Kush and SFV OG (a unique OG Kush variant originating in the San Fernando Valley), this hybrid has some big shoes to fill. This crazy Cali girl will reward you with top-shelf OG weed riddled with sweet citrus and earth aromas, as well as a strong yet balanced and versatile high—something that's not easy to find in the world of OG strains.

Boasting a perfect balance of indica and sativa genetics, Larry OG is easy to grow and performs particularly well indoors. With our feminized Larry OG seeds, forget about flying to Cali for great weed—in a matter of weeks, this hardy hybrid will reward you with true OG bud that's bound to tick all the boxes.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['modified kush mints', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1741077436304-152247_2360861_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Tangie Feminised Seeds',
			description: `Boasting fresh notes of oranges, mandarins, tangerines, and lemons, Tangie in many ways pays homage to the beloved Tangerine Dream of the 1990s. However, this sativa marvel has an uplifting, creative buzz and excellent growth traits that make for a completely unique variety that deserves a spot in every sativa lover's cannabis garden.

Born from California Orange and Skunk, Tangie instantly became a hit in Dutch coffeeshops. But her rise to fame didn't stop there; today, Tangie is beloved across the world for her quintessential sativa high and vibrant citrus aromas/flavours. And thanks to the efforts of our expert breeders, growing this mighty sativa queen at home couldn't be any easier than with our feminized Tangie seeds.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['tangerine truffle breath', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '20616491',
					taxCode: 'TAX002'
				}
			],
			images: ['1741077568569-152245_2360960_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Ice Cream Haze Feminised Seeds',
			description: `Ice Cream Haze is a vigorous and potent Haze cannabis strain with an extremely high THC percentage of between 18-22% on average (with peaks of up to 25%) and a very generous yield.

Ice Cream Haze is easy to grow and has an average flowering time of approximately 8-10 weeks. She is a great all-rounder and does well in almost all types of grow systems/conditions.

This Sativa-dominant hybrid has long, thick and sticky blooms. Her strong, penetrating terpene profile is unique and loved by all those who adore a strong fruity Haze smell/taste.

The harvest potential of this strain belongs firmly in the XXL category, which means that extremely high yields can be achieved when grown well. The long-lasting high of Ice Cream Haze has a hybrid effect (both mental and physical), which is energetic, euphoric and uplifting thanks to the strong Haze genes.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['magic melon', 'autoflower', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '77340601',
					taxCode: 'TAX002'
				}
			],
			images: ['1741077750019-152235_2198140_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Euforia Feminised Seeds',
			description:
				'Euforia was developed by the breeders at Dutch Passion in 1996. It is a very fine Skunk selection, very heavy bloom, bumper harvest, the famous Skunk "high", taste but not as sweet as their other Skunk selections.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubba kush', 'feminized', 'seeds'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '24921789',
					taxCode: 'TAX002'
				}
			],
			images: ['1741077863910-147865_2361625_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Super Lemon Haze x RS11 Feminised Seeds',
			description: `Super Lemon Haze x RS11 is a cross of our all-time winning strain, the Super Lemon Haze with the very popular strain RS11, bred by DeoFarm and selected by Doja and Wizard Trees, a very exclusive USA cut that has won a lot of fame for its very fruity taste with a hint of Z.

The mix of both strains is a delightful fruit bowl combination that will get some very sour notes at the end of flowering, enhanced by the citrusy power of the Super Lemon Haze.

Growers will get some great yields and very high THC levels.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['rene', 'full spectrum', 'seeds', 'collection'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '37114314',
					taxCode: 'TAX002'
				}
			],
			images: ['1741077967252-152234_2347153_pimcore_1_1.avif'],
			discounts: []
		}
	];

	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Faminized Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
