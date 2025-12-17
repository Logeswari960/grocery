const mongoose = require("mongoose");
const User = require("./Models/userModel");
const Product = require("./Models/productModel");
require("dotenv").config();

const createTestData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Create test users
    const testUsers = [
      {
        name: "Test User",
        email: "logeswari30122006@gmail.com",
        password: "123456789",
        role: "user"
      },
      {
        name: "Admin User", 
        email: "surya@123gmail.com",
        password: "123456789",
        role: "admin"
      },
      {
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        role: "user"
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: "password123",
        role: "user"
      }
    ];

    for (const userData of testUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const user = new User(userData);
        await user.save();
        console.log(`✅ Created ${userData.role}: ${userData.email}`);
      } else {
        console.log(`⚠️  User already exists: ${userData.email}`);
      }
    }

    // Create test products
    const testProducts = [
      { name: "Fresh Tomatoes", price: 40, quantity: 100 },
      { name: "Organic Apples", price: 120, quantity: 50 },
      { name: "Fresh Milk", price: 60, quantity: 30 },
      { name: "Brown Bread", price: 35, quantity: 25 },
      { name: "Basmati Rice", price: 80, quantity: 200 }
    ];

    for (const productData of testProducts) {
      const existingProduct = await Product.findOne({ name: productData.name });
      if (!existingProduct) {
        const product = new Product(productData);
        await product.save();
        console.log(`✅ Created product: ${productData.name}`);
      } else {
        console.log(`⚠️  Product already exists: ${productData.name}`);
      }
    }

    console.log("🎉 Test data creation completed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

createTestData();