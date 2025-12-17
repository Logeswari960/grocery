const Product = require("../Models/productModel");

// Add Product (Admin)
exports.addProduct = async (req, res) => {
  try {
    const { name, price, stock, category } = req.body;
    const uploadedImage = req.file ? req.file.filename : null;
    
    console.log('📦 ADD PRODUCT REQUEST:', { name, price, stock, category, uploadedImage });

    if (!name || !price || !stock) {
      console.log('❌ PRODUCT ADD FAILED: Missing fields');
      return res.status(400).json({ message: "Name, price, and stock are required" });
    }

    const product = new Product({ 
      name, 
      price, 
      stock,
      category: category || "General",
      image: uploadedImage || "default.jpg"
    });
    await product.save();
    console.log('✅ PRODUCT SAVED TO MONGODB:', product);

    res.status(201).json({
      message: "Product added successfully",
      data: product
    });
  } catch (error) {
    console.error('❌ ADD PRODUCT ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    console.log('📋 GET ALL PRODUCTS REQUEST');
    const products = await Product.find();
    console.log('📦 PRODUCTS FROM MONGODB:', products.length, 'products found');
    
    // Show detailed product data
    if (products.length > 0) {
      console.log('📋 PRODUCT DETAILS:');
      products.forEach((product, index) => {
        console.log(`   ${index + 1}. ID: ${product._id}`);
        console.log(`      Name: ${product.name}`);
        console.log(`      Price: ₹${product.price}`);
        console.log(`      Stock: ${product.stock}`);
        console.log(`      Category: ${product.category}`);
        console.log(`      Image: ${product.image}`);
        console.log('      ---');
      });
    }
    
    res.status(200).json(products);
  } catch (error) {
    console.error('❌ GET PRODUCTS ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get Products by Category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    console.log('📋 GET PRODUCTS BY CATEGORY:', category);
    
    const products = await Product.find({ category: new RegExp(category, 'i') });
    console.log(`📦 ${category.toUpperCase()} PRODUCTS:`, products.length, 'found');
    
    res.status(200).json(products);
  } catch (error) {
    console.error('❌ GET CATEGORY PRODUCTS ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    console.log('🗑️ DELETE PRODUCT REQUEST for ID:', req.params.id);
    await Product.findByIdAndDelete(req.params.id);
    console.log('✅ PRODUCT DELETED FROM MONGODB');
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error('❌ DELETE PRODUCT ERROR:', error.message);
    res.status(500).json({ message: error.message });
  }
};
