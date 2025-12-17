const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const { getAllUsers } = require("../Controllers/userController");
const {
  addProduct,
  getProducts,
  getProductsByCategory,
  deleteProduct
} = require("../Controllers/productController");

// User Management
router.get("/users", getAllUsers);

// Product Management
router.post("/products", upload.single('image'), addProduct);
router.get("/products", getProducts);
router.get("/products/category/:category", getProductsByCategory);
router.delete("/products/:id", deleteProduct);

module.exports = router;
