const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./Models/userModel");
const Product = require("./Models/productModel");
const Cart = require("./Models/cartModel");
const Contact = require("./Models/contactModel");

const checkDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected successfully");

    // Check Users
    const users = await User.find();
    console.log(`\n👥 USERS: ${users.length} total`);
    users.forEach((user, i) => {
      console.log(`   ${i+1}. ${user.name} (${user.email}) - ${user.role}`);
    });

    // Check Products
    const products = await Product.find();
    console.log(`\n📦 PRODUCTS: ${products.length} total`);
    products.forEach((product, i) => {
      console.log(`   ${i+1}. ${product.name} - ₹${product.price} (Stock: ${product.stock || product.quantity})`);
    });

    // Check Cart Items
    const cartItems = await Cart.find();
    console.log(`\n🛒 CART ITEMS: ${cartItems.length} total`);
    cartItems.forEach((item, i) => {
      console.log(`   ${i+1}. ${item.productName} - Qty: ${item.quantity} - ₹${item.totalPrice}`);
    });

    // Check Contact Messages
    const contacts = await Contact.find();
    console.log(`\n📧 CONTACT MESSAGES: ${contacts.length} total`);
    contacts.forEach((contact, i) => {
      console.log(`   ${i+1}. ${contact.name} (${contact.email}) - ${contact.message.substring(0, 50)}...`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

checkDatabase();