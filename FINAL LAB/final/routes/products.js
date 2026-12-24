const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

// Personal numbers: S = 4, L = 4
const PER_PAGE = 4;
const LOW_STOCK = 4;

// Special characters ko normal text banata hai
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Home page: search, filter, sort, pagination
router.get("/", async function (req, res, next) {
  try {
    const q = typeof req.query.q === "string"
      ? req.query.q.trim()
      : "";

    const category = typeof req.query.category === "string"
      ? req.query.category
      : "";

    let sort = req.query.sort;

    if (sort !== "price_asc" && sort !== "price_desc") {
      sort = "newest";
    }

    // Search aur category filter
    const filter = {};

    if (q) {
      filter.name = {
        $regex: escapeRegex(q),
        $options: "i"
      };
    }

    if (category) {
      filter.category = category;
    }

    // Sorting
    let order = { createdAt: -1, _id: -1 };

    if (sort === "price_asc") {
      order = { price: 1, _id: 1 };
    }

    if (sort === "price_desc") {
      order = { price: -1, _id: 1 };
    }

    // Matching products count
    const total = await Product.countDocuments(filter);

    const totalPages = Math.max(
      1,
      Math.ceil(total / PER_PAGE)
    );

    // Pagination
    let page = Number(req.query.page);

    if (!Number.isInteger(page) || page < 1) {
      page = 1;
    }

    if (page > totalPages) {
      page = totalPages;
    }

    const products = await Product.find(filter)
      .sort(order)
      .skip((page - 1) * PER_PAGE)
      .limit(PER_PAGE);

    // Database se unique categories
    const categories = await Product.distinct("category");

    // Database ke total products without filter
    const allCount = await Product.countDocuments();

    // Pagination links
    function pageLink(number) {
      const params = new URLSearchParams({
        q: q,
        category: category,
        sort: sort,
        page: String(number)
      });

      return "/?" + params.toString() + "#deals";
    }

    res.render("index", {
      title: "eBay Header Design",
      products,
      categories,
      q,
      category,
      sort,
      page,
      totalPages,
      total,
      allCount,
      pageLink,
      lowStock: LOW_STOCK
    });

  } catch (err) {
    next(err);
  }
});

// Product detail page
router.get("/products/:id", async function (req, res, next) {
  try {
    let product = null;

    if (mongoose.isValidObjectId(req.params.id)) {
      product = await Product.findById(req.params.id);
    }

    if (!product) {
      return res.status(404).render("404", {
        title: "Product not found",
        message: "Product not found"
      });
    }

    res.render("product", {
      title: "eBay Product - " + product.name,
      product: product,
      lowStock: LOW_STOCK
    });

  } catch (err) {
    next(err);
  }
});

module.exports = router;