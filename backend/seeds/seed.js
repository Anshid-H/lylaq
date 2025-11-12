import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  await connectDB(process.env.MONGO_URI);
  await User.deleteMany();
  await Product.deleteMany();

  const pass = await bcrypt.hash('Admin123!', 10);
  const admin = await User.create({ name: 'Admin', email: 'admin@example.com', password: pass, role: 'admin' });
  console.log('Admin created:', admin.email);

  const products = [
    { title: 'Blue T-Shirt', description: 'Soft cotton t-shirt', price: 19.99, category: 'clothing', countInStock: 50 },
    { title: 'Running Shoes', description: 'Lightweight runners', price: 79.99, category: 'shoes', countInStock: 20 },
  ];
  await Product.insertMany(products);
  console.log('Products added');
  process.exit();
};

seed();
