const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./Models/userModel");
const Product = require("./Models/productModel");

const addTestData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected for test data");

    // Add test users
    const testUsers = [
      { name: "John Doe", email: "john@test.com", password: "123456", role: "user" },
      { name: "Jane Smith", email: "jane@test.com", password: "123456", role: "user" },
      { name: "Admin User", email: "admin@test.com", password: "admin123", role: "admin" }
    ];

    // Add test products
    const testProducts = [
      { name: "Apple", price: 50, quantity: 100 },
      { name: "Banana", price: 30, quantity: 150 },
      { name: "Orange", price: 40, quantity: 80 },
      { name: "Milk", price: 60, quantity: 50 }
    ];

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("🗑️ Cleared existing data");

    // Insert test data
    const users = await User.insertMany(testUsers);
    const products = await Product.insertMany(testProducts);

    console.log("✅ Test data added successfully:");
    console.log(`👥 Users: ${users.length}`);
    console.log(`📦 Products: ${products.length}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding test data:", error);
    process.exit(1);
  }
};

addTestData();