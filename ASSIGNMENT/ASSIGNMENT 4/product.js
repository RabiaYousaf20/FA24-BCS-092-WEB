// product.js - product page: reads ?id=5 from the URL and loads that product from the API
import { apiGet } from "./api.js";
import { addToCart, formatMoney } from "./cart.js";
import "./auth-ui.js";

const params = new URLSearchParams(location.search);
const id = params.get("id");                          // MongoDB id (text), or null

const btn = document.querySelector(".product-cart-btn");
let product = null;

async function loadProduct() {
  try {
    if (id) {
      product = await apiGet("/products/" + id);      // GET /api/products/:id
    } else {
      // no id in the URL -> show the car floor mats
      const all = await apiGet("/products");
      product = all.find(p => p.category === "Car Accessories") || all[0];
    }

    document.title = "eBay Product - " + product.name;
    document.querySelector("#product-heading").textContent = product.name;
    document.querySelector("#product-img").src = product.image;
    document.querySelector("#product-img").alt = product.name;
    document.querySelector("#product-category").textContent = "Featured product · " + product.category;
    document.querySelector("#product-description").textContent = product.description;
    document.querySelector(".breadcrumb-item.active").textContent = product.category;
    document.querySelector(".product-price-current").textContent = formatMoney(product.price);

    const oldEl = document.querySelector(".product-price-old");
    const saveEl = document.querySelector(".product-price-save");
    if (product.oldPrice) {
      const saved = product.oldPrice - product.price;
      oldEl.textContent = formatMoney(product.oldPrice);
      saveEl.textContent = "You save " + formatMoney(saved) + " (" + Math.round((saved / product.oldPrice) * 100) + "%)";
    } else {
      oldEl.textContent = "";
      saveEl.textContent = "";
    }

    // the feature list and specs on this page were written for the floor mats only
    if (product.category !== "Car Accessories") document.querySelector("#extra-details").hidden = true;
  } catch (error) {
    document.querySelector("#product-heading").textContent =
      (error.status === 404 || error.status === 400) ? "Product not found" : "Could not load product";
    btn.disabled = true;
    console.error(error);
  }
}
//control the quantity in add to cart
btn.addEventListener("click", function () {
  if (!product) return;
  const qty = Math.max(1, parseInt(document.querySelector("#quantity").value, 10) || 1);
  addToCart(product, qty);
  btn.innerHTML = '<i class="bi bi-check2 me-2"></i>Added';
  setTimeout(function () {
    btn.innerHTML = '<i class="bi bi-cart3 me-2"></i>Add to Cart';
  }, 900);
});

loadProduct();