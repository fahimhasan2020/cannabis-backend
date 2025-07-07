import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';

async function upsertCategoryData(model, data) {
	for (const item of data) {
		const existingItem = await model.findOne({ name: item.name });
		if (existingItem) {
			await model.updateOne({ _id: existingItem._id }, item);
			console.log(`Updated: ${item.name}`);
		} else {
			await model.create(item);
			console.log(`Inserted: ${item.name}`);
		}
	}
}

async function seedCategory() {
	try {
		// Connect to the database
		await mongoose.connect(process.env.MONGODB_URL);
		console.log('Database connected successfully');

		const shopCategoryData = [
			{
				name: 'Cannabis',
				label: 'Cannabis'.replace(/\s+/g, '-').toLowerCase(),
				isVisibleOnCustomerBottomNavigation: true,
				icon: '1727429015087-Group 47855.svg',
				status: 'active'
			},
			{
				name: 'Accessories',
				label: 'Accessories'.replace(/\s+/g, '-').toLowerCase(),
				isVisibleOnCustomerBottomNavigation: true,
				icon: '1727428977229-Vector (1).svg',
				status: 'active'
			},
			{
				name: 'Seeds',
				label: 'Seeds'.replace(/\s+/g, '-').toLowerCase(),
				isVisibleOnCustomerBottomNavigation: true,
				icon: '1727428898731-Group.svg',
				status: 'active'
			},
			{
				name: 'Brand',
				label: 'Brand'.replace(/\s+/g, '-').toLowerCase(),
				status: 'active'
			}
		];

		const cannabisSubcategory = [
			{
				name: 'Cannabis Flower',
				icon: '1734103632921-CannabisFlower.svg',
				orderNumber: 1,
				status: 'active'
			},
			{
				name: 'Joints Flowers',
				icon: '1734103675304-JointsFlower.svg',
				orderNumber: 2,
				status: 'active'
			},
			{
				name: 'THC Capsules',
				icon: '1734103707021-THC Capsules.svg',
				orderNumber: 3,
				status: 'active'
			},
			{
				name: 'THC Topical',
				icon: '1734103752824-THC Topical.svg',
				orderNumber: 4,
				status: 'active'
			},
			{
				name: 'Bubble Hash',
				icon: '1734103785734-bubble hash 1.svg',
				orderNumber: 5,
				status: 'active'
			},
			{
				name: 'Hash Rosin',
				icon: '1734103817347-HashRosin.svg',
				orderNumber: 6,
				status: 'active'
			},
			{
				name: 'Co2 Concentrates',
				icon: '1734103858443-Co2concentrates.svg',
				orderNumber: 7,
				status: 'active'
			},
			{
				name: 'Joints Infused',
				icon: '1734103949268-Joints Infused.svg',
				orderNumber: 8,
				status: 'active'
			},
			{
				name: 'BHO concentrates',
				icon: '1734104021860-bhoconcentrates.svg',
				orderNumber: 9,
				status: 'active'
			},
			{
				name: 'Vape Pens',
				icon: '1734104061286-Vape Pens.svg',
				orderNumber: 10,
				status: 'active'
			},
			{
				name: 'SHO Pens',
				icon: '1734104119596-SHOPens.svg',
				orderNumber: 11,
				status: 'active'
			},
			{
				name: 'THC Drinks',
				icon: '1734104147612-THC drinks 1.svg',
				orderNumber: 12,
				status: 'active'
			},
			{
				name: 'THC Edibles',
				icon: '1734104191023-THCEdibles.svg',
				orderNumber: 13,
				status: 'active'
			},
			{
				name: 'RSO',
				icon: '1734104233129-RSO.svg',
				orderNumber: 14,
				status: 'active'
			},
			{
				name: 'Medical Cannabis',
				icon: '1734104293108-MedicalCannabis.svg',
				orderNumber: 15,
				status: 'active'
			},
			{
				name: 'THC Tinctures',
				icon: '1734104363922-THCTinctures.svg',
				orderNumber: 16,
				status: 'active'
			},
			{
				name: 'Cartridges',
				icon: '1734104468139-Cartridges.svg',
				orderNumber: 17,
				status: 'active'
			},
			{
				name: 'Cannabis CBD',
				icon: '1734104560333-cbd-oil (1) 1.svg',
				orderNumber: 18,
				status: 'active'
			}
		];

		const accessoriesSubcategory = [
			{
				name: 'Hemp CBD',
				icon: '1734090783258-Icon.svg',
				orderNumber: 1,
				status: 'active'
			},
			{
				name: 'Hemp THC',
				icon: '1734094754583-HempTHC.svg',
				orderNumber: 2,
				status: 'active'
			},
			{
				name: 'Hemp Pets',
				icon: '1734094808103-Hemp Pets.svg',
				orderNumber: 3,
				status: 'active'
			},
			{
				name: 'Hemp Edibles',
				icon: '1734094958399-hemp edibles - with leaf 1.svg',
				orderNumber: 4,
				status: 'active'
			},
			{
				name: 'Hemp Drinks',
				icon: '1734095076617-HempDrinks.svg',
				orderNumber: 5,
				status: 'active'
			},
			{
				name: 'Hemp Topical',
				icon: '1734095450707-hemp topical - with leaf 1.svg',
				orderNumber: 6,
				status: 'active'
			},
			{
				name: 'Storage Containers',
				icon: '1734095975243-StorageContainers.svg',
				orderNumber: 7,
				status: 'active'
			},
			{
				name: 'Dab Rigs',
				icon: '1734096035370-DabRigs.svg',
				orderNumber: 8,
				status: 'active'
			},
			{
				name: 'Vaporizers',
				icon: '1734099321145-Vaporizers.svg',
				orderNumber: 9,
				status: 'active'
			},
			{
				name: 'Bongs Flower',
				icon: '1726258887568-bongs.svg',
				orderNumber: 10,
				status: 'active'
			},
			{
				name: 'Pipes Glass/Metal',
				icon: '1734102169860-PipesGlassMetal.svg',
				orderNumber: 11,
				status: 'active'
			},
			{
				name: 'Rolling Trays',
				icon: '1734102229422-RollingTrays.svg',
				orderNumber: 12,
				status: 'active'
			},
			{
				name: 'Lighters Wicks',
				icon: '1734102267419-LightersWicks.svg',
				orderNumber: 13,
				status: 'active'
			},
			{
				name: 'Torches',
				icon: '1734102322880-Torches.svg',
				orderNumber: 14,
				status: 'active'
			},
			{
				name: 'Button Ups',
				icon: '1734102370906-Button Ups.svg',
				orderNumber: 15,
				status: 'active'
			},
			{
				name: 'T Shirts',
				icon: '1734102441571-T Shirts.svg',
				orderNumber: 16,
				status: 'active'
			},
			{
				name: 'Hats',
				icon: '1734102480703-Hats.svg',
				orderNumber: 17,
				status: 'active'
			},
			{
				name: 'Hoodies',
				icon: '1734102517378-Hoodies.svg',
				orderNumber: 18,
				status: 'active'
			},
			{
				name: 'Rolling Papers',
				icon: '1734102552743-RollingPapers.svg',
				orderNumber: 19,
				status: 'active'
			},
			{
				name: 'Blunt Wraps',
				icon: '1734102586234-BluntWraps.svg',
				orderNumber: 20,
				status: 'active'
			},
			{
				name: 'Odor Management',
				icon: '1734102628250-OdorManagement.svg',
				orderNumber: 21,
				status: 'active'
			}
		];

		const seedSubcategory = [
			{
				name: 'Sativa Seeds',
				icon: '1734102702465-SativaSeeds.svg',
				orderNumber: 1,
				status: 'active'
			},
			{
				name: 'Indica Seeds',
				icon: '1734102730170-IndicaSeeds.svg',
				orderNumber: 2,
				status: 'active'
			},
			{
				name: 'Hybrid Seeds',
				icon: '1734102961914-HybridSeeds.svg',
				orderNumber: 3,
				status: 'active'
			},
			{
				name: 'Auto Flower',
				icon: '1734103027636-Auto Flower.svg',
				orderNumber: 4,
				status: 'active'
			},
			{
				name: 'Rooted Clones',
				icon: '1734103109527-Non-rootedClones.svg',
				orderNumber: 5,
				status: 'active'
			},
			{
				name: 'Land race Seeds',
				icon: '1734103144533-Land race Seeds.svg',
				orderNumber: 6,
				status: 'active'
			},
			{
				name: 'Feminized Seeds',
				icon: '1734103182811-FeminizedSeeds.svg',
				orderNumber: 7,
				status: 'active'
			},
			{
				name: 'Regular Seeds',
				icon: '1734103217697-RegularSeeds.svg',
				orderNumber: 8,
				status: 'active'
			},
			{
				name: 'Clearance Seeds',
				icon: '1734103249353-ClearanceSeeds.svg',
				orderNumber: 9,
				status: 'active'
			},
			{
				name: 'New Strains',
				icon: '1734103279533-NewStrains.svg',
				orderNumber: 10,
				status: 'active'
			},
			{
				name: 'CBD Seeds',
				icon: '1734103325022-CBDSeeds.svg',
				orderNumber: 11,
				status: 'active'
			},
			{
				name: 'Seed Breeders',
				icon: '1734103356040-SeedBreeders.svg',
				orderNumber: 12,
				status: 'active'
			},
			{
				name: 'Free Seeds',
				icon: '1734103390218-FreeSeeds.svg',
				orderNumber: 13,
				status: 'active'
			},
			{
				name: 'Seed Specials',
				icon: '1734103423118-SeedSpecials.svg',
				orderNumber: 14,
				status: 'active'
			},
			{
				name: 'Gas Flavor Seeds',
				icon: '1734103451467-Gas Flavor Seeds.svg',
				orderNumber: 15,
				status: 'active'
			},
			{
				name: 'Fruit Flavor Seeds',
				icon: '1734103483191-Fruit Flavor Seeds.svg',
				orderNumber: 16,
				status: 'active'
			},
			{
				name: 'Classics Seed',
				icon: '1734103510974-ClassicsSeed.svg',
				orderNumber: 17,
				status: 'active'
			}
		];

		// Upsert shop categories
		await upsertCategoryData(ShopCategoryModel, shopCategoryData);

		const shopCategories = await ShopCategoryModel.find({});

		// Assign subcategories to the appropriate shop category IDs
		const cannabisCategoryId = shopCategories.find((cat) => cat.name === 'Cannabis')?._id;
		const accessoriesCategoryId = shopCategories.find((cat) => cat.name === 'Accessories')?._id;
		const seedsCategoryId = shopCategories.find((cat) => cat.name === 'Seeds')?._id;

		if (cannabisCategoryId) cannabisSubcategory.forEach((item) => (item.shopCategory = cannabisCategoryId));
		if (accessoriesCategoryId) accessoriesSubcategory.forEach((item) => (item.shopCategory = accessoriesCategoryId));
		if (seedsCategoryId) seedSubcategory.forEach((item) => (item.shopCategory = seedsCategoryId));

		// Upsert categories
		await upsertCategoryData(CategoryModel, cannabisSubcategory);
		await upsertCategoryData(CategoryModel, accessoriesSubcategory);
		await upsertCategoryData(CategoryModel, seedSubcategory);

		console.log('Shop Category and Categories created or updated successfully');
	} catch (err) {
		console.error('Error seeding Product:', err);
	} finally {
		// Close the database connection
		await mongoose.disconnect();
		console.log('Database connection closed');
	}
}

// Execute the admin seeder
seedCategory()
	.then(() => {
		console.log('Shop Category and Categories seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding Product:', err);
		process.exit(1);
	});
