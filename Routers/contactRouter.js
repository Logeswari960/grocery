const express = require("express");
const router = express.Router();
const Contact = require("../Models/contactModel");

// 📌 CREATE CONTACT (User)
router.post("/create", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: contact
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 📌 GET ALL CONTACTS (Admin)
router.get("/all", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 📌 DELETE CONTACT (Admin)
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Contact deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
