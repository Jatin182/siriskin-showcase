require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');
const { mockProducts } = require('../data/mockProducts');

const seed = async () => {
  try {
    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
      family: 4,
    });
    console.log('✅ Connected to MongoDB');

    // ── Products ────────────────────────────────────────────────
    console.log('🌱 Seeding products...');
    await Product.deleteMany({});
    const cleanedProducts = mockProducts.map(p => ({
      ...p,
      // Ensure shades is an array (some products have null)
      shades: Array.isArray(p.shades) ? p.shades : [],
      sizes:  Array.isArray(p.sizes)  ? p.sizes  : [],
    }));
    await Product.insertMany(cleanedProducts);
    console.log(`✅ ${cleanedProducts.length} products seeded`);

    // ── Users ───────────────────────────────────────────────────
    console.log('🌱 Seeding users...');
    await User.deleteMany({});
    const users = [
      {
        id: 'USER-001',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'password123',
        phone: '9876543210',
        role: 'user',
        skinType: 'combination',
        skinConcerns: ['brightening', 'anti-aging'],
        points: 2450,
        isVerified: true,
      },
      {
        id: 'USER-002',
        name: 'Ananya Reddy',
        email: 'ananya@example.com',
        password: 'password123',
        phone: '9876543211',
        role: 'user',
        skinType: 'dry',
        skinConcerns: ['hydration', 'sensitivity'],
        points: 890,
        isVerified: true,
      },
      {
        id: 'USER-003',
        name: 'Kavya Nair',
        email: 'kavya@example.com',
        password: 'password123',
        phone: '9876543212',
        role: 'user',
        skinType: 'oily',
        skinConcerns: ['acne', 'pores'],
        points: 1230,
        isVerified: true,
      },
      {
        id: 'ADMIN-001',
        name: 'SiriSkin Admin',
        email: 'admin@siriskin.com',
        password: 'password123',
        role: 'admin',
        points: 0,
        isVerified: true,
      },
    ];
    // Use create() so the pre-save password hashing hook runs for each user
    for (const u of users) await User.create(u);
    console.log(`✅ ${users.length} users seeded`);

    // ── Orders ──────────────────────────────────────────────────
    console.log('🌱 Seeding sample orders...');
    await Order.deleteMany({});
    const priya = await User.findOne({ email: 'priya@example.com' });
    const sampleOrders = [
      {
        userId: priya._id,
        items: [
          { productId: 'SKU-001', name: 'Golden Glow Vitamin C Serum', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', price: 2499, quantity: 1 },
          { productId: 'SKU-003', name: 'Blue Lotus Overnight Mask', image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=400&q=80', price: 1899, quantity: 1 },
        ],
        shipping: { name: 'Priya Sharma', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
        subtotal: 4398,
        shippingCost: 0,
        total: 4398,
        status: 'delivered',
        paymentStatus: 'paid',
        paymentMethod: 'Razorpay',
      },
      {
        userId: priya._id,
        items: [
          { productId: 'SKU-007', name: 'Obsidian Kajal', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80', price: 899, quantity: 2 },
        ],
        shipping: { name: 'Priya Sharma', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
        subtotal: 1798,
        shippingCost: 149,
        total: 1947,
        status: 'shipped',
        paymentStatus: 'paid',
        paymentMethod: 'UPI',
      },
    ];
    await Order.insertMany(sampleOrders);
    console.log(`✅ ${sampleOrders.length} sample orders seeded`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Products :', cleanedProducts.length);
    console.log('Users    :', users.length);
    console.log('Orders   :', sampleOrders.length);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
