import mongoose from 'mongoose';
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { UserModel } from '../models/UserModel.js';
import { randomNumber } from '../helpers/utility.js';
import dotenv from 'dotenv';
dotenv.config();
const BATCH_LIMIT = 20;

const processProducts = async () => {
  try {
    const dbUri = process.env.MONGODB_URL || 'mongodb://localhost:27017/dummyproducts';

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(dbUri, {
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 30000,
        maxPoolSize: 10,
      });
    }

    const db = mongoose.connection.db;
    const collection = db.collection('dummyproducts');

    const cursor = collection.find({
      key: { $exists: true },
      productType: "cannabisProducts",
      $or: [
        { status: { $exists: false } },
        { status: { $ne: 'failed' } },
      ],
    }).batchSize(100);

    const shopCategory = await ShopCategoryModel.findOne({ name: 'Cannabis' }).lean();
    if (!shopCategory) {
      console.error('shopCategory "Cannabis" not found.');
      return;
    }

    let batch = [];
    let processedCount = 0;
    let failedCount = 0;

    for await (const product of cursor) {
      batch.push(product);

      if (batch.length >= BATCH_LIMIT) {
        await Promise.all(batch.map(p => processProduct(p, shopCategory, collection)));
        processedCount += batch.length;
        batch = [];
      }
    }

    if (batch.length > 0) {
      await Promise.all(batch.map(p => processProduct(p, shopCategory, collection)));
      processedCount += batch.length;
    }

    console.log(`Processing complete. Success: ${processedCount}, Failed: ${failedCount}`);
  } catch (error) {
    console.error('Error in processProducts:', error);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    process.exit(0);
  }
};

const processProduct = async (product, shopCategory, collection) => {
  try {
    if (product.productType !== 'cannabisProducts') return;

    const [category, vendor] = await Promise.all([
      CategoryModel.findOne({ name: product?.category }).lean(),
      UserModel.findOne({ email: product?.email }).lean(),
    ]);

    if (!category) {
      await collection.updateOne(
        { _id: product._id },
        { $set: { status: 'failed', message: 'category not found' } }
      );
      return;
    }

    if (!vendor) {
      await collection.updateOne(
        { _id: product._id },
        { $set: { status: 'failed', message: 'vendor not found' } }
      );
      return;
    }

    const tags = product?.tags?.split(',') || ['tag'];

    const singleProduct = {
      name: product?.name,
      description: product?.description,
      shopCategory: shopCategory._id,
      category: category._id,
      vendor: vendor._id,
      tags,
      brandName: product?.brandName,
      variants: [{
        variantId: randomNumber(7),
        title: product?.title || product?.name,
        sku: product?.sku || randomNumber(8),
        thc: product?.thc || 1,
        packageSize: product?.packageSize || `${randomNumber(2)}g`,
        dosageAmount: product?.dosageAmount || `${randomNumber(2)}mg`,
        price: product?.price || randomNumber(3),
        inventory: {
          quantity: product?.quantity || randomNumber(3),
          policy: product?.policy || 'continue',
          management: product?.management || 'droppz',
        },
        weight: {
          value: product?.value || randomNumber(2),
          unit: product?.unit || 'g',
        },
        barcode: randomNumber(13),
        taxCode: `TAX${randomNumber(3)}`,
      }],
      images: [product?.key],
    };

    await CannabisProductModel.create(singleProduct);
    await collection.deleteOne({ _id: product._id });

  } catch (err) {
    console.error(`Failed to process product with id ${product._id}:`, err);
    await collection.updateOne(
      { _id: product._id },
      { $set: { status: 'failed', message: err.message || 'unexpected error' } }
    );
  }
};

processProducts();
