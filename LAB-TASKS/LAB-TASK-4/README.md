# Lab Task 4: Product List API

A small Express server that returns a list of products as JSON, and an HTML page that fetches and displays them.

## Files

| File | Purpose |
|---|---|
| `server.js` | Express server with the `GET /api/products` route |
| `index.html` | Page that loads the products using `fetch()` |
| `package.json` | Project details and dependencies |
| `package-lock.json` | Exact dependency versions |

## Requirements

- Node.js 18 or later
- Express 5 and CORS (installed by `npm install`)

## How to run

1. Install the dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node server.js
   ```
3. Open `index.html` in a browser. Keep the server running.

## API

`GET http://localhost:3000/api/products` returns status `200` and an array of products:

```json
[
  { "id": 1, "name": "Laptop", "price": 120000 },
  { "id": 2, "name": "Mobile", "price": 65000 }
]
```

(Only the first two of the five products are shown here.)

## CORS

The page and the server have different origins, so the server enables CORS with `origin: '*'`. This allows any origin, which is fine for a lab but should be restricted in a real application.

## Author

Rabia