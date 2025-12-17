const mongoose = require("mongoose");
const User = require("./Models/userModel");
const Product = require("./Models/productModel");
const Cart = require("./Models/cartModel");
require("dotenv").config();

const cleanAll = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Clean duplicate and undefined users
    await User.deleteMany({ name: { $in: [null, undefined] } });
    
    // Remove duplicate emails, keep only the latest one
    const duplicateEmails = await User.aggregate([
      { $group: { _id: "$email", count: { $sum: 1 }, docs: { $push: "$_id" } } },
      { $match: { count: { $gt: 1 } } }
    ]);

    for (const duplicate of duplicateEmails) {
      const idsToDelete = duplicate.docs.slice(0, -1); // Keep last one
      await User.deleteMany({ _id: { $in: idsToDelete } });
      console.log(`🗑️ Removed ${idsToDelete.length} duplicate users for ${duplicate._id}`);
    }

    // Add admin users
    const adminUsers = [
      { name: "Admin User", email: "admin@grocery.com", password: "admin123", role: "admin" },
      { name: "Surya Admin", email: "surya@123gmail.com", password: "123456789", role: "admin" }
    ];

    for (const adminData of adminUsers) {
      const existing = await User.findOne({ email: adminData.email });
      if (!existing) {
        await new User(adminData).save();
        console.log(`👑 Created admin: ${adminData.email}`);
      }
    }

    // Add sample products
    const sampleProducts = [
      { name: "Fresh Tomatoes", price: 40, stock: 100, category: "Vegetables" },
      { name: "Organic Apples", price: 120, stock: 50, category: "Fruits" },
      { name: "Fresh Milk", price: 60, stock: 30, category: "Dairy" }
    ];

    for (const productData of sampleProducts) {
      const existing = await Product.findOne({ name: productData.name });
      if (!existing) {
        await new Product(productData).save();
        console.log(`📦 Created product: ${productData.name}`);
      }
    }

    // Show final counts
    const users = await User.find();
    const products = await Product.find();
    const cartItems = await Cart.find();
    
    console.log("=" .repeat(50));
    console.log(`👑 Admins: ${users.filter(u => u.role === 'admin').length}`);
    console.log(`👤 Users: ${users.filter(u => u.role === 'user').length}`);
    console.log(`📦 Products: ${products.length}`);
    console.log(`🛒 Cart Items: ${cartItems.length}`);
    console.log("=" .repeat(50));

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

cleanAll();