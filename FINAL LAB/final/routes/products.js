const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

// home page: all products
router.get("/", async function (req, res, next) {
  try {
    const products = await Product.find();
    res.render("index", { title: "eBay Header Design", products: products });
  } catch (err) {
    next(err); // goes to the error handler in app.js
  }
});

// one product
router.get("/products/:id", async function (req, res, next) {
  try {
    let product = null;
    // an ID like "abc" is not valid, so we do not even ask the database
    if (mongoose.isValidObjectId(req.params.id)) {
      product = await Product.findById(req.params.id);
    }

    if (!product) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    res.render("product", { title: "eBay Product - " + product.name, product: product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
