import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { UserModel } from '../../../models/UserModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
export async function seedAutoFlowerProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Auto Flower' }).select({ _id: 1 });

	const data = [
		{
			name: 'Special Queen 1 Auto Feminised Seeds',
			description:
				'Special Queen 1 Auto descends from parent strains Power Bud and Big Skunk Auto. This can only mean one thing: tantalising flavours and a deeply stoning experience. Perfect for quiet evenings, this cultivar will melt your body into the couch while keeping your mind alert and switched on. Buy these seeds and expect a bountiful yield in a matter of weeks.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['mendocino', 'cherry pie', 'THC', 'seeds', 'autoflower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Pack Seeds',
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
					barcode: '82995009',
					taxCode: 'TAX002'
				}
			],
			images: ['1741073077461-152257_2360948_pimcore_1.avif'],
			discounts: []
		},
		{
			name: 'Pink Mist Auto Feminised Seeds',
			description:
				'Pink Mist Auto descends from Pink Mist and Royal Haze Auto. This feminized autoflowering hybrid serves up rewarding yields without taking up much space, making her suitable for small grow tents and concealed corners of the garden. Buy Pink Mist Auto seeds and enjoy a euphoric and uplifting high supported by scents and flavours of lavender, blueberries, and earth.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['auto-licous', 'multipack', 'seeds', 'autoflower'],
			vendor: vendor._id,
			variants: [
				{
					title: '1 Multipack Seeds',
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
			images: ['1741073437855-152255_2360890_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Purple Lemonade Auto Feminised Seeds',
			description:
				'Purple Lemonade Auto ranks as one of the strongest autoflowering strains available and offers sweet, fruity, and floral tastes to boot. Not only that, but she races to harvest at lightning speed and delivers ample returns. Our breeders created this variety by starting out with Purple Haze, a legendary sativa-dominant strain known for its euphoric high and sweet and spicy flavour. Then, they added Lemon Skunk to the mix to add an uplifting effect and boatloads of skunky phytochemicals. Finally, Sweet Skunk Auto was selected to contribute speedy growth and more mouth-watering flavours. Purple Lemonade Auto emerged from this triad as a fast and potent indica-dominant hybrid.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['guava', 'stardawg', '510 thread', 'cartridge'],
			vendor: vendor._id,
			variants: [
				{
					title: 'Purple Lemonade Auto Feminised Seeds',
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
			images: ['1741073576776-152253_2360907_pimcore_1.avif'],
			discounts: []
		},
		{
			name: 'Shortcut Auto Feminised Seeds',
			description: `Shortcut Auto Feminised is a hybrid autoflowering strain bred by backcrossing Pineapple Runtz. Plants are short to medium in height, robust and productive with resinous flowers.

Shortcut Auto thrives indoors as well as outdoors. In an 80 day cycle from germination through to harvest these plants produce impressive yields of up to 825gr/m2 (77.2gr/ft2). The mature buds are bright green with orange hairs and with a fine coating of trichomes.

The terps. produce a spicy, earthy aroma that has notes of fresh pineapple on the finish.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['magic melon', 'seeds', 'autoflower'],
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
			images: ['1741073783435-152208_2337517_pimcore_1.avif'],
			discounts: []
		}
	];

	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Auto Flower Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
