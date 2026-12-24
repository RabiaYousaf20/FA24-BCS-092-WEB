// cart-page.js - cart.html: shows the cart, validates the form, sends the order to the API
import { getCart, setQty, removeItem, clearCart, total } from "./cart.js";
import { apiPost, getUser, logout } from "./api.js";
import "./auth-ui.js";

const list = document.querySelector("#cart-items");
const totalEl = document.querySelector("#cart-total");
const money = n => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

/* ---------- render the cart ---------- */
function render() {
  const items = getCart();
  list.innerHTML = items.length
    ? items.map(i => `
        <div class="cart-row">
          <img src="${i.image}" alt="${i.name}">
          <div class="cart-info">${i.name}<br><strong>${money(i.price)}</strong></div>
          <input type="number" min="1" value="${i.qty}" data-id="${i.id}" class="form-control qty-input">
          <span class="line-total">${money(i.price * i.qty)}</span>
          <button class="btn btn-outline-danger btn-sm" data-remove="${i.id}">Remove</button>
        </div>`).join("")
    : "<p>Your cart is empty.</p>";
  totalEl.textContent = money(total());
}

list.addEventListener("change", e => {
  if (e.target.matches(".qty-input")) {
    setQty(e.target.dataset.id, e.target.value);
    render();
  }
});

list.addEventListener("click", e => {
  const id = e.target.dataset.remove;
  if (id) { removeItem(id); render(); }
});

/* ---------- checkout validation (regex) ---------- */
const rules = {
  name:    { re: /^[A-Za-z][A-Za-z\s'.-]{1,49}$/,   msg: "Enter your full name (letters only, 2–50 characters)." },
  email:   { re: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, msg: "Enter a valid email, e.g. name@example.com." },
  phone:   { re: /^\+?\d[\d\s-]{8,14}$/,            msg: "Enter a valid phone number (9–15 digits, e.g. +92 300 1234567)." },
  address: { re: /^[\w\s,.#'/-]{10,120}$/,          msg: "Enter a full address (at least 10 characters)." },
};

function check(field) {
  const input = document.querySelector("#" + field);
  const ok = rules[field].re.test(input.value.trim());
  input.classList.toggle("is-invalid", !ok);
  input.classList.toggle("is-valid", ok);
  input.nextElementSibling.textContent = ok ? "" : rules[field].msg;
  return ok;
}

const form = document.querySelector("#checkout-form");
const success = document.querySelector("#form-success");

// show a green (good) or red (bad) message under the button
function showMessage(html, good) {
  success.className = (good ? "text-success" : "text-danger") + " fw-bold mt-3";
  success.innerHTML = html;
}

Object.keys(rules).forEach(f =>
  document.querySelector("#" + f).addEventListener("blur", () => check(f))
);

// if the user is logged in, fill name and email for them
const user = getUser();
if (user) {
  document.querySelector("#name").value = user.name;
  document.querySelector("#email").value = user.email;
}

form.addEventListener("submit", async e => {
  e.preventDefault();                                  // always stop the normal submit
  success.textContent = "";
  const results = Object.keys(rules).map(check);       // validate every field so all errors show
  if (!results.every(Boolean)) return;                 // invalid -> blocked
  if (!getCart().length) { showMessage("Your cart is empty.", false); return; }

  // ordering needs an account
  if (!getUser()) {
    showMessage('Please <a href="login.html?next=cart.html">log in</a> or <a href="register.html?next=cart.html">register</a> to place your order.', false);
    return;
  }

  try {
    // POST /api/orders  (api.js adds the login token to the request)
    const data = await apiPost("/orders", {
      name: document.querySelector("#name").value.trim(),
      email: document.querySelector("#email").value.trim(),
      phone: document.querySelector("#phone").value.trim(),
      address: document.querySelector("#address").value.trim(),
      items: getCart().map(i => ({ id: i.id, qty: i.qty }))   // only id + qty; the server looks up prices
    });

    showMessage("Order #" + data.order.id.slice(-6) + " placed. Total " + money(data.order.total) + ". Thank you!", true);
    clearCart();
    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    render();
  } catch (err) {
    if (err.status === 401) {                          // token expired or invalid
      logout();
      location.href = "login.html?next=cart.html";
      return;
    }
    showMessage(err.message, false);
  }
});

render();