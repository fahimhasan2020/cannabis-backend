import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { UserModel } from '../models/UserModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { ProductModel } from '../models/ProductModel.js';
import { SaveProductModel } from '../models/SaveProductModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { seedCannabisFlowerProduct } from './products/cannabis/cannabisFlower.js';
import { seedJointFlowerProduct } from './products/cannabis/jointsFlower.js';
import { seedThcCapsulesProduct } from './products/cannabis/thcCapsules.js';
import { seedThcTopicalProduct } from './products/cannabis/thcTopical.js';
import { seedBubbleHashProduct } from './products/cannabis/bubbleHash.js';
import { seedHashRosinProduct } from './products/cannabis/hashRosin.js';
import { seedCo2ConcentratesProduct } from './products/cannabis/co2Concentrates.js';
import { seedJointInfusedProduct } from './products/cannabis/jointsInfused.js';
import { seedbhoConcentratesProduct } from './products/cannabis/bhoConcentrates.js';
import { seedVapePensProduct } from './products/cannabis/vapePens.js';
import { seedShoPensProduct } from './products/cannabis/shoPens.js';
import { seedThcDrinksProduct } from './products/cannabis/thcDrinks.js';
import { seedThcEdiblesProduct } from './products/cannabis/thcEdibles.js';
import { seedMedicalCannabisProduct } from './products/cannabis/medicalCannabis.js';
import { seedthcTincturesProduct } from './products/cannabis/thcTinctures.js';
import { seedCartridgesProduct } from './products/cannabis/cartridges.js';
import { seedCannabisCBDProduct } from './products/cannabis/cannabiscbd.js';
import { seedRsoProduct } from './products/cannabis/rso.js';
import { seedAutoFlowerProduct } from './products/seeds/autoFlower.js';
import { seedCBDSeedsProduct } from './products/seeds/cbdseeds.js';
import { seedClassicSeedProduct } from './products/seeds/classicSeeds.js';
import { seedClearanceSeedsProduct } from './products/seeds/clearanceseeds.js';
import { seedFaminizedSeedsProduct } from './products/seeds/faminized.js';
import { seedFreeSeedsProduct } from './products/seeds/freeSeeds.js';
import { seedFruitFlavorProduct } from './products/seeds/fruitflavor.js';
import { seedGasFlavorProduct } from './products/seeds/gasFlavor.js';
import { seedHybridSeedsProduct } from './products/seeds/hybridseeds.js';
import { seedIndicaSeedsProduct } from './products/seeds/indicaseeds.js';
import { seedLandRacesProduct } from './products/seeds/landrace.js';
import { seedNewStarainsProduct } from './products/seeds/newStrains.js';
import { seedRegularSeedsProduct } from './products/seeds/regularseeds.js';
import { seedRootedClonesProduct } from './products/seeds/rootedClones.js';
import { seedSativaSeedsProduct } from './products/seeds/sativaseeds.js';
import { seedBreedersProduct } from './products/seeds/seedBreeders.js';
import { seedSpecialProduct } from './products/seeds/seedSpecial.js';
import { seedBluntWrapsProduct } from './products/accessories/bluntWraps.js';
import { seedBongsFlowerProduct } from './products/accessories/bongsFlower.js';
import { seedButtonsProduct } from './products/accessories/buttons.js';
import { seedStorageContainerProduct } from './products/accessories/storageContainer.js';
import { seedHatsProduct } from './products/accessories/hats.js';
import { seedHempCBDProduct } from './products/accessories/hempCbd.js';
import { seedHempDrinksProduct } from './products/accessories/hempDrinks.js';
import { seedHempEdiblesProduct } from './products/accessories/hempEdibles.js';
import { seedHempPetsProduct } from './products/accessories/hempPets.js';
import { seedHempTHCProduct } from './products/accessories/hempThc.js';
import { seedHempTopicalProduct } from './products/accessories/hempTopical.js';
import { seedHoodiesProduct } from './products/accessories/hoodies.js';
import { seedLightersProduct } from './products/accessories/lighters.js';
import { seedOdrProduct } from './products/accessories/odr.js';
import { seedPipesProduct } from './products/accessories/pipes.js';
import { seedRollingPaperProduct } from './products/accessories/rollingPaper.js';
import { seedTorchesProduct } from './products/accessories/torches.js';
import { seedTraysProduct } from './products/accessories/trays.js';
import { seedTshirtsProduct } from './products/accessories/tShirts.js';
import { seedVaporizersProduct } from './products/accessories/vaporizers.js';
import { seedDabRingsProduct } from './products/accessories/dabrigs.js';
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
import { SeedProductModel } from '../models/SeedProduct.js';

async function seedUser() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	await SaveProductModel.deleteMany();
	await CannabisProductModel.deleteMany();
	await AccessoriesProductModel.deleteMany();
	await SeedProductModel.deleteMany();
	await seedCannabisFlowerProduct();
	await seedJointFlowerProduct();
	await seedThcCapsulesProduct();
	await seedThcTopicalProduct();
	await seedBubbleHashProduct();
	await seedHashRosinProduct();
	await seedCo2ConcentratesProduct();
	await seedJointInfusedProduct();
	await seedbhoConcentratesProduct();
	await seedVapePensProduct();
	await seedShoPensProduct();
	await seedThcDrinksProduct();
	await seedRsoProduct();
	await seedThcEdiblesProduct();
	await seedMedicalCannabisProduct();
	await seedthcTincturesProduct();
	await seedCartridgesProduct();
	await seedCannabisCBDProduct();
	// //seeds data
	await seedAutoFlowerProduct();
	await seedCBDSeedsProduct();
	//totally remove from here
	// await seedClassicSeedProduct();
	// await seedClearanceSeedsProduct();
	//totally remove from there
	await seedFaminizedSeedsProduct();
	//totally remove from here
	// await seedFreeSeedsProduct();
	// await seedFruitFlavorProduct();
	// await seedGasFlavorProduct();
	// await seedHybridSeedsProduct();
	// await seedIndicaSeedsProduct();
	// await seedLandRacesProduct();
	// await seedNewStarainsProduct();
	//totally remove from there
	await seedRegularSeedsProduct();
	//totally remove from here
	// await seedRootedClonesProduct();
	// await seedSativaSeedsProduct();
	// await seedBreedersProduct();
	// await seedSpecialProduct();
	//totally remove from there
	//accessories product
	await seedBluntWrapsProduct();
	await seedBongsFlowerProduct();
	await seedButtonsProduct();
	await seedDabRingsProduct();
	await seedHatsProduct();
	await seedHempCBDProduct();
	await seedHempDrinksProduct();
	await seedHempEdiblesProduct();
	await seedHempPetsProduct();
	await seedHempTHCProduct();
	await seedHempTopicalProduct();
	await seedHoodiesProduct();
	await seedLightersProduct();
	await seedOdrProduct();
	await seedPipesProduct();
	await seedRollingPaperProduct();
	await seedStorageContainerProduct();
	await seedTorchesProduct();
	await seedTraysProduct();
	await seedTshirtsProduct();
	await seedVaporizersProduct();
	await mongoose.disconnect();
}

// Execute the admin seeder
seedUser()
	.then(() => {
		console.log('Product seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding Product:', err);
		process.exit(1);
	});
