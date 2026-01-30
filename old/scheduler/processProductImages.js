import dotenv from 'dotenv';
dotenv.config();
import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { uploadFileToS3 } from '../helpers/upload.js';
import { pipeline } from 'stream/promises';
import { createWriteStream } from 'fs';
import os from 'os';

// For __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const CONCURRENT_DOWNLOADS = 5; // Number of concurrent downloads
const TEMP_DIR = path.join(os.tmpdir(), 'product_images'); // Use system temp directory

const downloadImage = async (url, filepath) => {
  const response = await axios({
    url,
    method: 'GET',
    responseType: 'stream',
    timeout: 30000 // 30 seconds timeout
  });
  
  const writer = createWriteStream(filepath);
  await pipeline(response.data, writer);
};

const processSingleProduct = async (collection, product) => {
  try {
    const imageUrl = product.images;
    const filename = `${product._id}-${Date.now()}${path.extname(new URL(imageUrl).pathname)}`;
    const localPath = path.join(TEMP_DIR, filename);
    
    // Download image
    await downloadImage(imageUrl, localPath);
    
    // Upload to S3
    const s3Result = await uploadFileToS3(localPath, { fileName: filename });
    
    // Update database
    await collection.updateOne(
      { _id: product._id },
      { $set: { key: s3Result.key } }
    );
    
    // Clean up local file
    await fs.unlink(localPath);
    
    console.log(`Processed image for product ${product._id}`);
    return true;
  } catch (error) {
    console.error(`Error processing product ${product._id}:`, error.message);
    return false;
  }
};

const processProductImages = async () => {
  try {
    const dbUri = process.env.MONGODB_URL || 'mongodb://localhost:27017/dummyproducts';
    
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(dbUri, {
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 30000,
        maxPoolSize: 10 // Increased connection pool size
      });
    }

    // Create temp directory if it doesn't exist
    await fs.mkdir(TEMP_DIR, { recursive: true });

    const db = mongoose.connection.db;
    const collection = db.collection('dummyproducts');
    
    // Use cursor for memory efficiency with large datasets
    const cursor = collection.find({ key: { $exists: false },
    // productType: "accessoriesproducts"
    }).batchSize(10);
    
    // Process products in concurrent batches
    const productBatch = [];
    let processedCount = 0;
    let failedCount = 0;

    for await (const product of cursor) {
     
      productBatch.push(processSingleProduct(collection, product));
      
      // When we have enough for a batch, process them concurrently
      if (productBatch.length >= CONCURRENT_DOWNLOADS) {
        const results = await Promise.allSettled(productBatch);
        processedCount += results.filter(r => r.status === 'fulfilled' && r.value).length;
        failedCount += results.filter(r => r.status === 'rejected' || !r.value).length;
        productBatch.length = 0; // Clear the batch
      }
    }

    // Process any remaining products in the final batch
    if (productBatch.length > 0) {
      const results = await Promise.allSettled(productBatch);
      processedCount += results.filter(r => r.status === 'fulfilled' && r.value).length;
      failedCount += results.filter(r => r.status === 'rejected' || !r.value).length;
    }

    console.log(`Processing complete. Success: ${processedCount}, Failed: ${failedCount}`);
    
  } catch (error) {
    console.error('Error in processProductImages:', error);
  } finally {
    // Clean up mongoose connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    process.exit(0);
  }
};

// Run the processor
processProductImages();