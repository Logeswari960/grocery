const User = require("../Models/userModel");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    let { userId, itemsCount, totalAmount, deliveryFee, grandTotal, paymentMethod } = req.body;
    
    console.log('💳 CREATE ORDER REQUEST:', { userId, itemsCount, totalAmount, deliveryFee, grandTotal, paymentMethod });

    // If userId is email, find the actual user ObjectId
    let actualUserId = userId;
    if (typeof userId === 'string' && userId.includes('@')) {
      const user = await User.findOne({ email: userId });
      if (user) {
        actualUserId = user._id;
        console.log('🔄 CONVERTED EMAIL TO USER ID:', { email: userId, userId: actualUserId });
      } else {
        console.log('❌ USER NOT FOUND:', userId);
        console.log('🔍 SEARCHING ALL USERS WITH EMAIL:', userId);
        const allUsers = await User.find();
        console.log('👥 ALL USERS:', allUsers.map(u => ({ email: u.email, name: u.name })));
        return res.status(404).json({ message: "User not found" });
      }
    }

    // For now, just return success (you can add Order model later)
    console.log('✅ ORDER PROCESSED:', {
      userId: actualUserId,
      items: itemsCount,
      total: `₹${grandTotal}`,
      payment: paymentMethod
    });

    res.status(201).json({ 
      message: "Order created successfully", 
      orderId: `ORD${Date.now()}`,
      status: "confirmed"
    });
  } catch (error) {
    console.error('❌ ORDER ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};