const mongoose = require("mongoose");
const User = require("./Models/userModel");
const Product = require("./Models/productModel");
const Cart = require("./Models/cartModel");
require("dotenv").config();

const resetDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Delete ALL data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Cart.deleteMany({});
    console.log("🗑️ Deleted all existing data");

    // Create fresh admin
    const admin = new User({
      name: "Surya Admin",
      email: "surya@123gmail.com", 
      password: "123456789",
      role: "admin"
    });
    await admin.save();
    console.log("👑 Created admin: surya@123gmail.com");

    // Create sample products
    const products = [
      { name: "Fresh Tomatoes", price: 40, stock: 100, category: "Vegetables" },
      { name: "Organic Apples", price: 120, stock: 50, category: "Fruits" },
      { name: "Fresh Milk", price: 60, stock: 30, category: "Dairy" }
    ];

    for (const productData of products) {
      await new Product(productData).save();
      console.log(`📦 Created product: ${productData.name}`);
    }

    console.log("🎉 Database reset complete!");
    console.log("👑 Admin Login: surya@123gmail.com / 123456789");
    console.log("👤 Now you can signup new users");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

resetDatabase();