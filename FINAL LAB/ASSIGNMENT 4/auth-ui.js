
import { getUser, logout } from "./api.js";

const box = document.querySelector("#auth-links");
const user = getUser();

if (box && user) {
  box.textContent = "Hi, " + user.name + "! ";   // textContent is safe (no HTML injection)

  const out = document.createElement("a");
  out.href = "#";
  out.textContent = "Sign out";
  out.addEventListener("click", function (e) {
    e.preventDefault();
    logout();
    location.href = "index.html";
  });
  box.appendChild(out);
}