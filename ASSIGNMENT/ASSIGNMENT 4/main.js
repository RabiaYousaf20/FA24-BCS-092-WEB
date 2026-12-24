// main.js 
//load productsss froma aaapi
import { apiGet } from "./api.js";
import { addToCart, formatMoney } from "./cart.js";
import "./auth-ui.js";

const grid = document.querySelector("#deals-grid");
let products = [];

// Build the HTML for one product card
function makeCard(p) {
  let oldPrice = "";
  if (p.oldPrice) {
    oldPrice = '<span class="deal-old">' + formatMoney(p.oldPrice) + "</span>";
  }

  return `
    <div class="col"><div class="deal-card">
      <div class="deal-image">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
        <button class="deal-heart" type="button" aria-label="Add to watchlist"><i class="bi bi-heart"></i></button>
      </div>
      <h3 class="deal-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <p class="deal-price">
        <span class="deal-current">${formatMoney(p.price)}</span>
        ${oldPrice}
      </p>
      <button class="btn btn-dark rounded-pill deal-cart-btn" data-id="${p.id}" type="button">Add to Cart</button>
    </div></div>`;
}

// Ask the API for the products and draw the cards
async function loadProducts() {
  try {
    products = await apiGet("/products");          // GET /api/products
    grid.innerHTML = products.map(makeCard).join("");
  } catch (error) {
    grid.innerHTML = '<p class="text-danger">Could not load products. Is the server running?</p>';
    console.error(error);
  }
}

// One click listener for ALL "Add to Cart" buttons
grid.addEventListener("click", function (e) {
  const button = e.target.closest(".deal-cart-btn");
  if (!button) return;

  const id = button.dataset.id;            // ids are text now (MongoDB ids), not numbers
  const product = products.find(p => p.id === id);

  addToCart(product, 1);

  button.textContent = "Added ✓";
  setTimeout(function () {
    button.textContent = "Add to Cart";
  }, 900);
});

loadProducts();