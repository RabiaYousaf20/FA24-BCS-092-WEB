const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");
const router = express.Router();

// ---- login (open to everyone) ----
router.get("/login", function (req, res) {
  res.render("admin/login", { title: "Admin login", message: "" });
});

router.post("/login", function (req, res) {
  const password = req.body.password;

  if (password && password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect("/admin/products");
  }
  res.status(401).render("admin/login", { title: "Admin login", message: "Wrong password" });
});

// ---- every route BELOW this line needs a logged-in admin ----
router.use(requireAdmin);

router.post("/logout", function (req, res, next) {
  req.session.destroy(function (err) {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

const categories = Product.schema.path("category").enumValues;

// take only the fields we expect from the form
function readForm(body) {
  const data = {
    name: body.name,
    price: body.price,
    category: body.category,
    image: body.image,
    description: body.description
  };
  if (body.stock !== "") data.stock = body.stock; // empty stock: keep default / old value
  return data;
}

// show the form (used for new, edit and for errors)
function showForm(res, status, action, values, errors) {
  res.status(status).render("admin/form", { title: "Product form", action, values, errors, categories });
}

function errorMessages(err) {
  if (err.errors) return Object.values(err.errors).map((e) => e.message);
  return ["Please check the values you typed"];
}

function isBadInput(err) {
  return err.name === "ValidationError" || err.name === "CastError";
}

function notFound(res) {
  res.status(404).render("404", { title: "Product not found", message: "Product not found" });
}

// ---- list ----
router.get("/products", async function (req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("admin/products", { title: "Admin products", products });
  } catch (err) {
    next(err);
  }
});

// ---- create ----
router.get("/products/new", function (req, res) {
  showForm(res, 200, "/admin/products", { stock: 10 }, []);
});

router.post("/products", async function (req, res, next) {
  try {
    await Product.create(readForm(req.body));
    req.flash("success", "Product created");
    res.redirect("/admin/products"); // post/redirect/get
  } catch (err) {
    if (!isBadInput(err)) return next(err);
    showForm(res, 422, "/admin/products", req.body, errorMessages(err));
  }
});

// runs only after requireAdmin, because the :id routes are below it
// a wrong ID gives the 404 page (for all routes with :id)
router.param("id", function (req, res, next, id) {
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  next();
});

// ---- edit ----
router.get("/products/:id/edit", async function (req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return notFound(res);
    showForm(res, 200, "/admin/products/" + product.id, product, []);
  } catch (err) {
    next(err);
  }
});

router.post("/products/:id", async function (req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, readForm(req.body), { runValidators: true });
    if (!product) return notFound(res);
    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (err) {
    if (!isBadInput(err)) return next(err);
    showForm(res, 422, "/admin/products/" + req.params.id, req.body, errorMessages(err));
  }
});

// ---- delete ----
router.post("/products/:id/delete", async function (req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return notFound(res);
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
