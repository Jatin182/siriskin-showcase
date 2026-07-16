const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const connectDB = async () => {
  if (process.env.MONGODB_ENABLED !== 'true') {
    console.log('📦 Using in-memory mock database (MONGODB_ENABLED=false)');
    return;
  }
  try {
    const mongoose = require('mongoose');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4
    });
    console.log('✅ MongoDB Atlas connected');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('📦 Falling back to in-memory mock database');
  }
};

module.exports = connectDB;
