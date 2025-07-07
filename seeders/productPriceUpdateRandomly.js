import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
import { SeedProductModel } from '../models/SeedProduct.js';
const updateProductPrice = async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      });
      console.log('Connected to MongoDB');
  
      // Update Cannabis Products with unique random prices (100-999)
      const allCannabis = await CannabisProductModel.find({ 'variants.0.price': { $exists: true } });
      for (const cannabis of allCannabis) {
        // console.log(cannabis.variants[0].wholesale);
        cannabis.variants[0].price = Math.floor(10 + Math.random() * 100);
        await cannabis.save();
      }
      console.log(`Updated ${allCannabis.length} cannabis products individually`);  

  
      // Update Accessories Products with unique random prices (100-999)
      const allAccessories = await AccessoriesProductModel.find({ 'variants.0.price': { $exists: true } });
      for (const accessories of allAccessories) {
        accessories.variants[0].price = Math.floor(100 + Math.random() * 899);
        await accessories.save();
      }
      console.log(`Updated ${allAccessories.length} accessories products individually`);
     
      // Update Seed Products with unique random prices (100-999)
      const allSeeds = await SeedProductModel.find({ 'variants.0.price': { $exists: true } });
        for (const seed of allSeeds) {
        seed.variants[0].price = Math.floor(100 + Math.random() * 899);
        await seed.save();
        }
    console.log(`Updated ${allSeeds.length} seed products individually`);
  
      process.exit(0);
    } catch (err) {
      console.error('Error updating prices:', err);
      process.exit(1);
    }
  }
  
  updateProductPrice();