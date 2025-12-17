const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads')); // Serve uploaded images

// ROUTERS
app.use("/api/signup", require("./Routers/signupRouter"));
app.use("/api/contact", require("./Routers/contactRouter"));
app.use("/api/auth", require("./Routers/authRouter"));
app.use("/api/admin", require("./Routers/adminRouter"));
app.use("/api/cart", require("./Routers/cartRouter"));
app.use("/api/orders", require("./Routers/orderRouter"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection failed:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
