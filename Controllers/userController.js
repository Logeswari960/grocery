const User = require("../Models/userModel");

const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    console.log('🔑 LOGIN REQUEST:', { email, role });

    const user = await User.findOne({ email, password, role });
    console.log('👤 USER FOUND IN MONGODB:', user ? 'Yes' : 'No');

    if (!user) {
      console.log('❌ LOGIN FAILED: Invalid credentials');
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log('✅ LOGIN SUCCESS:', { userId: user._id, role: user.role });
    res.status(200).json({
      message: "Login successful",
      role: user.role,
      userId: user._id
    });
  } catch (error) {
    console.error('❌ LOGIN ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// Admin – get all users
const getAllUsers = async (req, res) => {
  try {
    console.log('👥 GET ALL USERS REQUEST');
    const users = await User.find(); // Get ALL users (both admin and user)
    console.log('📊 USERS FROM MONGODB:', users.length, 'total users found');
    
    // Separate and show admin vs regular users
    const adminUsers = users.filter(u => u.role === 'admin');
    const regularUsers = users.filter(u => u.role === 'user');
    
    console.log('👑 ADMIN USERS:', adminUsers.length);
    adminUsers.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name} (${user.email}) - ADMIN`);
    });
    
    console.log('👤 REGULAR USERS:', regularUsers.length);
    regularUsers.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name} (${user.email}) - USER`);
    });
    
    res.status(200).json(users);
  } catch (error) {
    console.error('❌ GET USERS ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  loginUser,
  getAllUsers
};
