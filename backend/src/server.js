import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';
import { seedProducts } from './utils/seed.js';

dotenv.config();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI. Copy backend/.env.example to backend/.env and configure it.');
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');
  await seedProducts();
  app.listen(PORT, () => console.log(`ShopSphere API running at http://localhost:${PORT}`));
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}
