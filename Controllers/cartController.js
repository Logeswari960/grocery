const Cart = require("../Models/cartModel");

// Add to Cart
exports.addToCart = async (req, res) => {
  try {
    let { userId, productName, price, quantity } = req.body;
    
    // Clean price - remove currency symbols
    if (typeof price === 'string') {
      price = parseFloat(price.replace(/[^₹0-9.]/g, '').replace('₹', ''));
    }
    
    const totalPrice = price * quantity;
    
    console.log('🛒 ADD TO CART REQUEST:', { 
      userId, 
      productName, 
      price: `₹${price}`, 
      quantity, 
      totalPrice: `₹${totalPrice}` 
    });

    // If userId is email, find the actual user ObjectId
    let actualUserId = userId;
    if (typeof userId === 'string' && userId.includes('@')) {
      const User = require('../Models/userModel');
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

    // Check if item already exists in cart
    const existingItem = await Cart.findOne({ userId: actualUserId, productName });
    
    if (existingItem) {
      // Update existing item quantity and total
      existingItem.quantity += quantity;
      existingItem.totalPrice = existingItem.price * existingItem.quantity;
      await existingItem.save();
      
      console.log('🔄 CART ITEM UPDATED:', {
        productName: existingItem.productName,
        newQuantity: existingItem.quantity,
        newTotal: `₹${existingItem.totalPrice}`
      });
      
      res.status(200).json({ message: "Cart updated", data: existingItem });
    } else {
      // Create new cart item
      const cartItem = new Cart({
        userId: actualUserId,
        productName,
        price,
        quantity,
        totalPrice
      });

      await cartItem.save();
      console.log('✅ NEW CART ITEM SAVED:', {
        productName: cartItem.productName,
        price: `₹${cartItem.price}`,
        quantity: cartItem.quantity,
        totalPrice: `₹${cartItem.totalPrice}`
      });
      
      res.status(201).json({ message: "Item added to cart", data: cartItem });
    }
  } catch (error) {
    console.error('❌ CART ADD ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get Cart Items
exports.getCartItems = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log('📋 GET CART REQUEST for userId:', userId);
    
    const cartItems = await Cart.find({ userId });
    
    // Calculate total cart value
    const totalCartValue = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    
    console.log('📦 CART ITEMS FROM MONGODB:', {
      itemCount: cartItems.length,
      totalValue: `₹${totalCartValue}`,
      items: cartItems.map(item => ({
        product: item.productName,
        quantity: item.quantity,
        price: `₹${item.price}`,
        total: `₹${item.totalPrice}`
      }))
    });
    
    res.status(200).json({
      items: cartItems,
      summary: {
        totalItems: cartItems.length,
        totalValue: totalCartValue
      }
    });
  } catch (error) {
    console.error('❌ GET CART ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};