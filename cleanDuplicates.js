const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./Models/userModel");

const cleanDuplicates = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected");

    // Remove users with undefined names
    const deletedUndefined = await User.deleteMany({ name: { $in: [null, undefined, ""] } });
    console.log(`🗑️ Deleted ${deletedUndefined.deletedCount} users with undefined names`);

    // Keep only the latest user for each email
    const users = await User.find().sort({ createdAt: -1 });
    const emailMap = new Map();
    const toDelete = [];

    users.forEach(user => {
      if (emailMap.has(user.email)) {
        toDelete.push(user._id);
      } else {
        emailMap.set(user.email, user);
      }
    });

    if (toDelete.length > 0) {
      await User.deleteMany({ _id: { $in: toDelete } });
      console.log(`🗑️ Deleted ${toDelete.length} duplicate users`);
    }

    const finalUsers = await User.find();
    console.log(`\n👥 FINAL USERS: ${finalUsers.length} total`);
    finalUsers.forEach((user, i) => {
      console.log(`   ${i+1}. ${user.name} (${user.email}) - ${user.role}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

cleanDuplicates();