#!/usr/bin/env node

/**
 * Seed Script - Populate MongoDB with sample data
 * Run: node seed.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Product from './src/models/Product.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create sample users
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        phone: '1234567890',
        address: {
          street: '123 Admin St',
          city: 'Admin City',
          state: 'AC',
          postalCode: '123456',
          country: 'India'
        }
      },
      {
        name: 'John Doe',
        email: 'user@example.com',
        password: 'user123',
        role: 'user',
        phone: '9876543210',
        address: {
          street: '456 User Ave',
          city: 'User City',
          state: 'UC',
          postalCode: '654321',
          country: 'India'
        }
      }
    ]);

    console.log(`✓ ${users.length} users created`);

    // Create sample products
    const products = await Product.create([
      {
        name: 'Fresh Tomatoes',
        description: 'Ripe, juicy tomatoes perfect for salads and cooking',
        price: 40,
        category: 'Vegetables',
        stock: 50,
        image: '/uploads/tomatoes.jpg',
        discount: 10,
        tags: ['fresh', 'organic']
      },
      {
        name: 'Organic Bananas',
        description: 'Yellow, fresh bananas rich in potassium',
        price: 60,
        category: 'Fruits',
        stock: 40,
        image: '/uploads/bananas.jpg',
        discount: 5,
        tags: ['organic', 'healthy']
      },
      {
        name: 'Full Cream Milk',
        description: 'Pure, pasteurized full cream milk',
        price: 55,
        category: 'Dairy',
        stock: 30,
        image: '/uploads/milk.jpg',
        discount: 0,
        tags: ['dairy', 'fresh']
      },
      {
        name: 'Whole Wheat Bread',
        description: 'Freshly baked whole wheat bread',
        price: 45,
        category: 'Bakery',
        stock: 25,
        image: '/uploads/bread.jpg',
        discount: 8,
        tags: ['healthy', 'fresh']
      },
      {
        name: 'Orange Juice',
        description: 'Fresh orange juice - 1 Liter',
        price: 80,
        category: 'Beverages',
        stock: 35,
        image: '/uploads/juice.jpg',
        discount: 12,
        tags: ['juice', 'fresh']
      },
      {
        name: 'Potato Chips',
        description: 'Crispy and delicious potato chips',
        price: 30,
        category: 'Snacks',
        stock: 50,
        image: '/uploads/chips.jpg',
        discount: 15,
        tags: ['snacks', 'tasty']
      },
      {
        name: 'Frozen Peas',
        description: 'Frozen green peas - 500g',
        price: 50,
        category: 'Frozen',
        stock: 20,
        image: '/uploads/peas.jpg',
        discount: 10,
        tags: ['frozen', 'vegetables']
      },
      {
        name: 'Organic Carrots',
        description: 'Fresh organic carrots - 1kg',
        price: 35,
        category: 'Organic',
        stock: 45,
        image: '/uploads/carrots.jpg',
        discount: 5,
        tags: ['organic', 'vegetables']
      }
    ]);

    console.log(`✓ ${products.length} products created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('User: user@example.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
