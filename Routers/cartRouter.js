const express = require("express");
const router = express.Router();
const { addToCart, getCartItems } = require("../Controllers/cartController");
const { createOrder } = require("../Controllers/orderController");

router.post("/add", addToCart);
router.get("/:userId", getCartItems);
router.post("/order", createOrder);

module.exports = router;