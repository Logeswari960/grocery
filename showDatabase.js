const mongoose = require("mongoose");
const User = require("./Models/userModel");
const Product = require("./Models/productModel");
const Cart = require("./Models/cartModel");
require("dotenv").config();

const showAllData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB - TEST DATABASE");
    console.log("=" .repeat(60));

    // Show all users
    const users = await User.find();
    console.log(`👥 USERS COLLECTION (${users.length} total):`);
    if (users.length > 0) {
      users.forEach((user, index) => {
        console.log(`   ${index + 1}. ${user.name} (${user.email}) - ${user.role}`);
        console.log(`      ID: ${user._id}`);
        console.log(`      Created: ${user.createdAt}`);
        console.log("      ---");
      });
    } else {
      console.log("   No users found");
    }

    console.log("=" .repeat(60));

    // Show all products
    const products = await Product.find();
    console.log(`📦 PRODUCTS COLLECTION (${products.length} total):`);
    if (products.length > 0) {
      products.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ₹${product.price}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Quantity: ${product.quantity}`);
        console.log(`      Created: ${product.createdAt}`);
        console.log("      ---");
      });
    } else {
      console.log("   No products found");
    }

    console.log("=" .repeat(60));

    // Show all cart items
    const cartItems = await Cart.find();
    console.log(`🛒 CART COLLECTION (${cartItems.length} total):`);
    if (cartItems.length > 0) {
      cartItems.forEach((item, index) => {
        console.log(`   ${index + 1}. ${item.productName} x${item.quantity}`);
        console.log(`      ID: ${item._id}`);
        console.log(`      User ID: ${item.userId}`);
        console.log(`      Price: ₹${item.price} each`);
        console.log(`      Total: ₹${item.totalPrice}`);
        console.log(`      Added: ${item.createdAt}`);
        console.log("      ---");
      });
    } else {
      console.log("   No cart items found");
    }

    console.log("=" .repeat(60));
    console.log("🎯 DATABASE SUMMARY:");
    console.log(`   Users: ${users.length}`);
    console.log(`   Products: ${products.length}`);
    console.log(`   Cart Items: ${cartItems.length}`);
    console.log("=" .repeat(60));

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

showAllData();