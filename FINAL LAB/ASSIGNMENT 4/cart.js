// cart.js

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadge();
}

export function formatMoney(number) {
  return "$" + number.toFixed(2);
}

export function getCart() {
  return cart;
}

// Add a product 
export function addToCart(product, qty) {
  const found = cart.find(item => item.id === product.id);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty
    });
  }
  saveCart();
}

export function setQty(id, qty) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  const n = parseInt(qty, 10);
  item.qty = n >= 1 ? n : 1;
  saveCart();
}

export function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

export function clearCart() {
  cart = [];
  saveCart();
}

export function total() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function getCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// the red number on the cart icon in the header
export function updateBadge() {
  const badge = document.querySelector("#cart-count");
  if (badge) badge.textContent = getCount();
}

updateBadge();