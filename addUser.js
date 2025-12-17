const mongoose = require("mongoose");
const User = require("./Models/userModel");
require("dotenv").config();

const addUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    const newUser = new User({
      name: "LOGESWARI MUNIYANDI",
      email: "logeswari30122006@gmail.com",
      password: "123456789",
      role: "user"
    });

    await newUser.save();
    console.log("✅ User created: logeswari30122006@gmail.com");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

addUser();