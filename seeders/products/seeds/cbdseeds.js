import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedCBDSeedsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed1@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'CBD Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: "Aunt Ginny's Elixir CBD Auto Feminised Seeds",
			description: `Aunt Ginny's Elixir CBD Auto is a CBD-rich strain bred by crossing Jacky CBD F3 with Mitch's selection of Walter White Auto. Autnt Ginny's CBD Auto gives rise to plants with varying ratios of CBD:THC. This is a 60% indica strain that grows into medium-sized plants with some good yields.

This is a strain with large, dark green, almost blue, leaves that can have as many as eleven fingers. The life-cycle of Aunt Ginny's Elixir CBD Auto takes 75 - 85 days from seed to harvest and produces yields of 90 - 150 gr. from plants that grow to a height of up to 120 cm. The structure is rather columnar with a strong central cola and growers are advised not to over-feed or over-water these plants as they are not particularly hungry or thirsty. This is a great beginner strain as these plants can take quite a lot of abuse / mistakes and still produce well. High resin production makes this a good extract strain.

Both scent and taste are of classic pine and spice, and lemon with earthy notes. The effect is both soothing and uplifting and it also has therapeutic benefits helping to ease away  aches and pains.`,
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
			images: ['1741074061191-b384d1d2ef7eebc8e7af0cabaec50005d1f4063ee917016e39d6380d42252b81.avif'],
			discounts: []
		},
		{
			name: 'Harlequin CBD Feminised Seeds',
			description: `Harlequin CBD is a sativa-dominant strain with a very high CBD:THC ratio of between 36:1 - 44:1. Such strains are used by medical patients who do not wish to experience any of the psychoactive effects that THC causes, preferring to keep a clear head while enjoying bodily relaxation. Harlequin CBD is easy to grow.

Indoors, plants grow to be 70 - 90 cm. tall producing yields of 500 - 550gr/m2 in a 55 - 60 days flowering period. Plants cultivated in an outdoor setting will become bigger at 150 - 180 cm. and ready for harvest in the first 10 days of October in the northern hemisphere.

The dominant terpene is myrcene which lends an earthy/mango scent and flavour to this variety. Other terpenes present include pinene (pine) and caryophyllene, the latter contributing peppery/spicy notes.

CBD levels range between 18 - 22% while THC is rated at 0.5%. The effect is focused and relaxing without being intoxicating or sedative in nature. Harlequin CBD is recommended for the relief of pain, stress and anxiety.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['CBD', 'therapy', 'starter seeds', 'regular'],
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
			images: ['1741075911733-150495_2188749_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Peyote Wi-Fi CBD 2:1 Feminised Seeds',
			description: `To create Peyote Wi-Fi CBD 2:1 the strain Peyote Purple was crossed with WiFi OG and Seedsman CBD #2 (Candida phenotype) strains to offer soothing relief for medical consumers. The offspring produces twice as much CBD as THC thus greatly reducing any attendant psychoactivity.

Peyote Purple is descended from a selected S1 pheno-type of Bubba Kush and is an indica-dominant strain normally taking around 60 days to flower. Of the other parents, WiFi OG (The White x Fire OG) is a potent strain which is often used for treating symptoms of anxiety, depression, cancer, glaucoma, pain, and loss of appetite. Seedsman CBD #2 is a phenotype of Candida, a high-CBD strain originally developed by Medical Marijuana Genetics.

Peyote CBD 2:1 produces between 12 - 14% CBD whilst THC levels are around 6 - 8% which will help to provide relief from the symptoms of a wide range of ailments whilst not getting patients heavily stoned.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['tangerine', 't-bone', 'F3', 'seeds'],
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
			images: ['1741076148854-149939_2577483_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Critical Mass CBD Feminised Seeds',
			description: `Many cannabis enthusiasts see this Spanish strain as the perfect hybrid. It's easy to grow, gives a great yield and is of the highest quality. For those who don't have a huge amount of growing experience, or just plain don't have the time to put a huge amount of effort into their plants, this is the ideal strain. CBD Critical Mass plants grow extremely quickly and after just 65 ‚Äì 80 days of flowering time they are ready to be harvested. There are few plants that have as impressive a look about them; these plants grow to be enormous and impressive specimens that grow equally impressive and extremely sticky buds. The final product is super potent and generally Indica dominant. There are few growing methods that CBD Critical Mass won't respond well to. They need quite a bit of space to reach their full potential, however they have the rough height of an average Indica plant which makes them suitable for growers who are lacking in vertical space. The final product gives a steady, heavy, relaxing effect that is extremely couch friendly. It is often used by medical users and is great for those suffering from insomnia, migraines and muscle pain. It has a scent similar to the woodiness of tobacco with a little splash of hash. Many have even reported a pleasantly fruity after taste. For those who are just starting their growing hobby these feminised seeds are definitely a good way to go. Feminised seeds remove the issue of male plants which makes the growing process significantly easier for beginners.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['bubba kush', 'seeds', 'feminized'],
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
			images: ['1741076345685-149152_2359689_pimcore_1_1.avif'],
			discounts: []
		},
		{
			name: 'Raspberry Cough Feminised Seeds - 5',
			description: `With its clear, uppy yet calming effects, Nirvana Raspberry Cough seeds come highly recommended as a medical marijuana strain. Its mother is a Cambodian marijuana landrace with especially high THC levels, and its father is Nirvana's award-winning marijuana strain Ice. Raspberry Cough is an F1 cross with an abundance of red hairs and a tendency to develop blue hues in cooler night/dark temperatures. Raspberry Cough's aroma and flavour have a hint of Asian spice, yet taste decidedly of Dutch marijuana.`,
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
			images: ['1741076712896-140440_2018661_pimcore_1_2.avif'],
			discounts: []
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('CBD Seeds Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
