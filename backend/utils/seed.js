const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Product = require('../models/Product');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    console.log('Cleared existing data');

    // Create Admin
    const admin = await User.create({
      name: 'AgriMandi Admin',
      email: 'admin@agrimandi.in',
      phone: '9000000000',
      password: 'admin123',
      role: 'admin',
      isVerified: true,
    });

    // Create Farmers
    const farmer1 = await User.create({
      name: 'Ramesh Patel',
      email: 'ramesh@farmer.com',
      phone: '9111111111',
      password: 'farmer123',
      role: 'farmer',
      isVerified: true,
      farmDetails: {
        farmName: 'Patel Organic Farm',
        farmSize: 15,
        farmLocation: 'Nashik, Maharashtra',
        crops: ['tomato', 'onion', 'wheat'],
      },
      address: { city: 'Nashik', state: 'Maharashtra', pincode: '422001' },
    });

    const farmer2 = await User.create({
      name: 'Suresh Kumar',
      email: 'suresh@farmer.com',
      phone: '9222222222',
      password: 'farmer123',
      role: 'farmer',
      isVerified: true,
      farmDetails: {
        farmName: 'Green Valley Farm',
        farmSize: 30,
        farmLocation: 'Ludhiana, Punjab',
        crops: ['wheat', 'rice', 'cotton'],
      },
      address: { city: 'Ludhiana', state: 'Punjab', pincode: '141001' },
    });

    const farmer3 = await User.create({
      name: 'Anita Devi',
      email: 'anita@farmer.com',
      phone: '9333333333',
      password: 'farmer123',
      role: 'farmer',
      isVerified: true,
      farmDetails: {
        farmName: 'Devi Spice Garden',
        farmSize: 8,
        farmLocation: 'Wayanad, Kerala',
        crops: ['pepper', 'cardamom', 'turmeric'],
      },
      address: { city: 'Wayanad', state: 'Kerala', pincode: '673121' },
    });

    // Create Buyers
    await User.create({
      name: 'Raj Traders',
      email: 'raj@buyer.com',
      phone: '9444444444',
      password: 'buyer123',
      role: 'buyer',
      businessName: 'Raj Agro Traders',
      address: { city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
    });

    await User.create({
      name: 'Priya Wholesalers',
      email: 'priya@buyer.com',
      phone: '9555555555',
      password: 'buyer123',
      role: 'buyer',
      businessName: 'Priya Food Products',
      address: { city: 'Delhi', state: 'Delhi', pincode: '110001' },
    });

    // Create Products
    await Product.insertMany([
      {
        farmer: farmer1._id,
        name: 'Fresh Tomatoes',
        description: 'Freshly harvested red tomatoes. No pesticides used. Direct from farm.',
        category: 'vegetables',
        pricePerUnit: 25,
        unit: 'kg',
        stockQuantity: 500,
        minimumOrderQuantity: 10,
        location: { state: 'Maharashtra', district: 'Nashik', village: 'Dindori', pincode: '422202' },
        quality: 'A',
        isOrganic: true,
        isFeatured: true,
        harvestDate: new Date(),
        status: 'active',
      },
      {
        farmer: farmer1._id,
        name: 'Red Onions',
        description: 'Premium quality red onions. Good shelf life. Bulk available.',
        category: 'vegetables',
        pricePerUnit: 18,
        unit: 'kg',
        stockQuantity: 2000,
        minimumOrderQuantity: 50,
        location: { state: 'Maharashtra', district: 'Nashik', pincode: '422001' },
        quality: 'A',
        isFeatured: true,
        status: 'active',
      },
      {
        farmer: farmer2._id,
        name: 'Wheat (Sharbati)',
        description: 'High quality Sharbati wheat from Punjab. Ideal for flour mills and bakeries.',
        category: 'grains',
        pricePerUnit: 2200,
        unit: 'quintal',
        stockQuantity: 100,
        minimumOrderQuantity: 1,
        location: { state: 'Punjab', district: 'Ludhiana', pincode: '141001' },
        quality: 'A',
        isFeatured: true,
        status: 'active',
      },
      {
        farmer: farmer2._id,
        name: 'Basmati Rice',
        description: 'Aromatic long-grain Basmati rice. Aged for 1 year for best aroma.',
        category: 'grains',
        pricePerUnit: 8500,
        unit: 'quintal',
        stockQuantity: 50,
        minimumOrderQuantity: 1,
        location: { state: 'Punjab', district: 'Amritsar', pincode: '143001' },
        quality: 'A',
        isOrganic: false,
        status: 'active',
      },
      {
        farmer: farmer3._id,
        name: 'Black Pepper',
        description: 'Premium Malabar black pepper. Bold flavor and high piperine content.',
        category: 'spices',
        pricePerUnit: 550,
        unit: 'kg',
        stockQuantity: 200,
        minimumOrderQuantity: 5,
        location: { state: 'Kerala', district: 'Wayanad', pincode: '673121' },
        quality: 'A',
        isOrganic: true,
        isFeatured: true,
        status: 'active',
      },
      {
        farmer: farmer3._id,
        name: 'Green Cardamom',
        description: 'Large bold cardamom pods. Freshly harvested from high-altitude farms.',
        category: 'spices',
        pricePerUnit: 1800,
        unit: 'kg',
        stockQuantity: 80,
        minimumOrderQuantity: 1,
        location: { state: 'Kerala', district: 'Idukki', pincode: '685581' },
        quality: 'A',
        isOrganic: true,
        status: 'active',
      },
      {
        farmer: farmer1._id,
        name: 'Organic Turmeric',
        description: 'Certified organic turmeric. High curcumin content. Sun dried.',
        category: 'spices',
        pricePerUnit: 120,
        unit: 'kg',
        stockQuantity: 300,
        minimumOrderQuantity: 10,
        location: { state: 'Maharashtra', district: 'Sangli', pincode: '416416' },
        quality: 'organic',
        isOrganic: true,
        status: 'active',
      },
      {
        farmer: farmer2._id,
        name: 'Yellow Mustard Seeds',
        description: 'Clean and sorted mustard seeds. Good for oil extraction and cooking.',
        category: 'oilseeds',
        pricePerUnit: 5800,
        unit: 'quintal',
        stockQuantity: 30,
        minimumOrderQuantity: 1,
        location: { state: 'Punjab', district: 'Bathinda', pincode: '151001' },
        quality: 'B',
        status: 'active',
      },
    ]);

    console.log('\n✅ Seed data inserted successfully!\n');
    console.log('👤 Test Accounts:');
    console.log('   Admin  → admin@agrimandi.in   / admin123');
    console.log('   Farmer → ramesh@farmer.com    / farmer123');
    console.log('   Farmer → suresh@farmer.com    / farmer123');
    console.log('   Farmer → anita@farmer.com     / farmer123');
    console.log('   Buyer  → raj@buyer.com        / buyer123');
    console.log('   Buyer  → priya@buyer.com      / buyer123\n');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
