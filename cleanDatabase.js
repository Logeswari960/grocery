const mongoose = require("mongoose");
const User = require("./Models/userModel");
require("dotenv").config();

const cleanDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Remove users with undefined names
    const result = await User.deleteMany({ name: { $in: [null, undefined] } });
    console.log(`🗑️ Removed ${result.deletedCount} users with undefined names`);

    // Show remaining users
    const users = await User.find();
    console.log(`👥 Remaining users: ${users.length}`);
    users.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name} (${user.email}) - ${user.role}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

cleanDatabase();