import dotenv from 'dotenv';
import connectDB from '../src/config/db.js';
import Product from '../src/models/Product.js';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    const products = [
      {
        name: 'Classic T-Shirt',
        description: 'Comfortable cotton t-shirt',
        price: 19.99,
        category: 'Apparel',
        stock: 100,
        images: ['https://via.placeholder.com/400x300?text=T-Shirt'],
      },
      {
        name: 'Running Sneakers',
        description: 'Lightweight running shoes',
        price: 79.99,
        category: 'Footwear',
        stock: 50,
        images: ['https://via.placeholder.com/400x300?text=Sneakers'],
      },
      {
        name: 'Wireless Headphones',
        description: 'Noise-cancelling over-ear headphones',
        price: 129.99,
        category: 'Electronics',
        stock: 25,
        images: ['https://via.placeholder.com/400x300?text=Headphones'],
      },
    ];

    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
};

seed();
