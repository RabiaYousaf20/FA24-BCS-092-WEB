// routes/orders.js - protected: only a logged-in user can place an order
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");
const requireAuth = require("../middleware/auth");
const router = express.Router();

// POST /api/orders
// body: { name, email, phone, address, items: [ { id: "66f1...", qty: 2 }, ... ] }
router.post("/", requireAuth, async function (req, res) {
  const { name, email, phone, address, items } = req.body;

  if (!name || !email || !phone || !address) {
    return res.status(400).json({ error: "Name, email, phone and address are required." });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.id) || !Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ error: "Each item needs a valid product id and a qty of at least 1." });
    }
  }

  try {
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      // read the REAL price from the database (never trust the price sent by the browser)
      const product = await Product.findById(item.id);
      if (!product) {
        return res.status(404).json({ error: "Product " + item.id + " does not exist." });
      }
      total += product.price * item.qty;
      orderItems.push({ product: product._id, name: product.name, qty: item.qty, price: product.price });
    }

    // req.user.id was filled in by the auth middleware
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total: Math.round(total * 100) / 100,
      name: name,
      email: email,
      phone: phone,
      address: address
    });

    res.status(201).json({
      message: "Order placed.",
      order: { id: order._id.toString(), total: order.total, items: order.items.length, createdAt: order.createdAt }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// GET /api/orders  -> the logged-in user's own orders (extra, handy for the screenshot)
router.get("/", requireAuth, async function (req, res) {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ _id: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;