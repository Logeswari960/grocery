const express = require("express");
const router = express.Router();

const { signupUser, signupAdmin } = require("../Controllers/signupController");

// POST /api/signup
router.post("/", signupUser);

// POST /api/signup/admin
router.post("/admin", signupAdmin);

module.exports = router;
