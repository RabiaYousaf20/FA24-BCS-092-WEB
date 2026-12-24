
const API = "/api";


export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}

export function saveLogin(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// function that sends every request
async function request(path, options = {}) {
  const headers = { "Content-Type": "application/json" };

  // if logged in, attach the token so protected routes accept us
  const token = getToken();
  if (token) {
    headers.Authorization = "Bearer " + token;
  }
//send response to backeened usinh fetch
  const response = await fetch(API + path, { ...options, headers });
  const data = await response.json().catch(() => ({}));//ehrn backened give responseit convert the response into object

  
  if (!response.ok) {
    const error = new Error(data.error || "Request failed (" + response.status + ")");
    error.status = response.status;
    throw error;
  }
  return data;
}

export function apiGet(path) {
  return request(path);
}

export function apiPost(path, body) {
  return request(path, { method: "POST", body: JSON.stringify(body) });
}