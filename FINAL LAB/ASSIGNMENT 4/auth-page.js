// used by login and register 
import { apiPost, saveLogin } from "./api.js";
import "./auth-ui.js";

const form = document.querySelector("#auth-form");
const message = document.querySelector("#auth-message");
const isRegister = form.dataset.mode === "register";

//after login ch\ange the html page
function nextPage() {
  const next = new URLSearchParams(location.search).get("next");//location.search url ka query parameter ko read krta ha
  return next && /^[a-z-]+\.html$/.test(next) ? next : "index.html";//html page ki validity check krta ha nhi tu index return kr do
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  message.className = "text-danger fw-bold mt-3";
  message.textContent = "";

 
  const body = {
    email: document.querySelector("#email").value.trim(),
    password: document.querySelector("#password").value
  };
  if (isRegister) body.name = document.querySelector("#name").value.trim();

  // quick checks in the browser (the server checks again)
  if (isRegister && body.name.length < 2) { message.textContent = "Enter your name."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(body.email)) { message.textContent = "Enter a valid email."; return; }
  if (body.password.length < 6) { message.textContent = "Password must be at least 6 characters."; return; }

  try {
    const url = isRegister ? "/auth/register" : "/auth/login";
    const data = await apiPost(url, body);
    saveLogin(data.token, data.user);                  // remember the token
    location.href = nextPage();
  } catch (err) {
    message.textContent = err.message;                 // e.g. "Wrong email or password."
  }
});