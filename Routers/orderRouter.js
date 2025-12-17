const express = require("express");
const router = express.Router();
const { createOrder } = require("../Controllers/orderController");

router.post("/", createOrder);

module.exports = router;