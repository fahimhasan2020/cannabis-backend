import { readFile } from 'fs/promises';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // Ensure .env is loaded

const uri = process.env.MONGODB_URL;

const productSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('DummyProduct', productSchema, 'dummyproducts');

async function importData() {
  try {
    // Connect to MongoDB via Mongoose
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB');

    // Read and parse JSON file
    const data = await readFile('./misProducts/cannabis.json', 'utf8');
    const products = JSON.parse(data);

    if (!Array.isArray(products)) {
      throw new Error('JSON must be an array of objects');
    }

    // Optional: Clear existing data
    // await Product.deleteMany({});

    const result = await Product.insertMany(products);
    console.log(`✅ Imported ${result.length} products.`);
  } catch (err) {
    console.error('❌ Import failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

importData();
