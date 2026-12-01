import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { sampleProducts } from '../data/sampleProducts.js';

async function seedDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>') || uri.includes('<password>') || uri.includes('<cluster>')) {
    console.error(
      '[Seed] Valid MONGODB_URI is required in backend/.env to seed MongoDB Atlas.'
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log(`[Seed] Connected to MongoDB: ${mongoose.connection.name}`);

    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`[Seed] Successfully inserted ${inserted.length} products into MongoDB.`);
  } catch (error) {
    console.error('[Seed] Failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
