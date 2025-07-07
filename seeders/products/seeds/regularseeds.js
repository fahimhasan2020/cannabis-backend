import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { SeedProductModel } from '../../../models/SeedProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedRegularSeedsProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'seed@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Seeds' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Regular Seeds' }).select({ _id: 1 });

	const data = [
		{
			name: 'Kandahar Arghandab #2 Regular Seeds',
			description: `Kandahar Arghandab #2 Regular landrace seeds are selected from prime cannabis phenotypes at source in Kandahar, Afghanistan, by ethnobotanical researcher Landrace Warden. These particular seeds from Arghandab District in Kandahar Province are from broad-leaved indica plants with a range of colourful variants amongst its phenotypes. 

Kandahar Arghandab #2 landrace seeds are best grown outdoors where they exhibit very good resistance to heat, cold, drought and windy conditions. They take a period of 9 - 10 weeks (a couple of weeks faster than the Kandahar Arghandab #1) to complete the flowering phase and are therefore recommended for regions that do not suffer with heavy autumn rains, especially early in the season. These plants have a dominant scent of extremely earthy, nutty and spicy smells with subtle hints of sweetness which is commonly encountered in Kandahar’s Hashish. Within population from which these seeds were harvested were a generous number of plants exuding offensive, acrid, clove and garlic smells along with rich, creamy dairy and some putrid notes on the finish. 

The classic hashish flavour has notes of warm wood-smoke which leaves you with a sensation of having oily lips. The effect is relaxing, happy, calm and makes you forgetful along with inducing hunger pangs (a.k.a. the munchies).

N.B. Landrace Warden collection packs have been created in order to preserve Landrace and Heirloom Genetics, protect biodiversity, empower indigenous cultivation groups, and give back to the the superintendents of ancestral cannabis origin.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['mendocino cherry pie', 'thc auto', 'regular seeds'],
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
			images: ['1741076905346-2794d37fcfcb6d571ca7d3d0ab7794556cfc232a99025d2094fe6c0f3cb65ea5.avif'],
			discounts: []
		},
		{
			name: 'Sour Curry AD Regular Seeds',
			description: `Sour Curry AD is an indica-dominant F3 hybrid cross of AD 17 Blueberry and AD Blueberry. Sour Curry AD thrives in a wide range of climate types and, although it grows successfully indoors, is best-suited to outdoor / greenhouse cultivation. Some previous experience growing cannabis is an advantage and its smooth-edged, long, single-leaf structure in vegetative growth makes it reasonably stealthy. 

Plants grow tall, uop to 250 cm. in direct sunlight outdoors. Indoors, flowering lasts for a period of nine weeks or so with yields of 350 - 450 gr/m2. Outdoors, potential yields are high at up to 750 gr/plant. Outdoor harvests in the northern hemisphere will be during late October to mid-November, while those in southern latitudes should be in late April through to ther middle of May. Colourful red and purple buds are formed when temperatures dip. Plants are light feeders in veg. but increase nutrient requiremnts in flowering. Plants grown in the soil outdoors will need more nutrients as the large volume of soil and drainage has a buffering effect.

Sour Curry AD is named after the flavour of Thai / Lao curry it produces with notes of holy basil, bay leaves, curry leaves, and a hint of lemon. THC levels are high at approximately 20% give or take, while CBD is low at less than 1%. The effect is sedative, providing strong muscle relaxation and can lead to a heavy couch lock. Initially, there's a potent head and body high, which gradually evolves into a more relaxed, and less narcotic, experience after about an hour or so.`,
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['cbd therapy', 'starter seeds', 'regular'],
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
			images: ['1741077068731-4e697d4f74b967afbb779c721050bff5e7c999610688a819910b69149e2e7a79.avif'],
			discounts: []
		}
	];

	await Promise.all(
		data.map(async (item) => {
			await SeedProductModel(item).save();
		})
	);
	console.log('Regular Seeds Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
