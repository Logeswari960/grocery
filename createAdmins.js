const mongoose = require("mongoose");
const User = require("./Models/userModel");
require("dotenv").config();

const createAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Create admin users
    const adminUsers = [
      {
        name: "Admin User",
        email: "admin@grocery.com",
        password: "admin123",
        role: "admin"
      },
      {
        name: "Super Admin",
        email: "superadmin@grocery.com", 
        password: "super123",
        role: "admin"
      },
      {
        name: "Surya Admin",
        email: "surya@123gmail.com",
        password: "123456789",
        role: "admin"
      }
    ];

    for (const adminData of adminUsers) {
      const existingAdmin = await User.findOne({ email: adminData.email });
      if (!existingAdmin) {
        const admin = new User(adminData);
        await admin.save();
        console.log(`👑 Created admin: ${adminData.email}`);
      } else {
        console.log(`⚠️  Admin already exists: ${adminData.email}`);
      }
    }

    // Show all users
    const allUsers = await User.find();
    const admins = allUsers.filter(u => u.role === 'admin');
    const users = allUsers.filter(u => u.role === 'user');
    
    console.log("=" .repeat(50));
    console.log(`👑 ADMINS (${admins.length}):`);
    admins.forEach((admin, index) => {
      console.log(`   ${index + 1}. ${admin.name} (${admin.email})`);
    });
    
    console.log(`👤 USERS (${users.length}):`);
    users.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name} (${user.email})`);
    });
    console.log("=" .repeat(50));

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

createAdmins();