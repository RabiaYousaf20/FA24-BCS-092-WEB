# Web Engineering Final Lab

Name: Rabia
Roll number: FA24-BCS-092

## Personal numbers
- N = 92
- P = 10 (products seeded)
- S = 4 (products per page)
- L = 4 (stock below 4 and above 0 is "Low stock")

## How to run
1. Start MongoDB.
2. Copy .env.example to .env and set PORT, MONGO_URI, ADMIN_PASSWORD and SESSION_SECRET.
3. npm install
4. npm run seed
5. npm start, then open http://localhost:3000

## Routes
- GET / : home page with search, category, sort and pages
- GET /products/:id : one product
- GET /admin/login : login form
- POST /admin/login : check the password
- POST /admin/logout : end the session
- GET /admin/products : table of products
- GET /admin/products/new : form for a new product
- POST /admin/products : create a product
- GET /admin/products/:id/edit : edit form
- POST /admin/products/:id : update a product
- POST /admin/products/:id/delete : delete a product

## Files changed (compared with the baseline copy)
- Removed: index.html, product.html (now EJS views)
- Moved to public/: style.css, assets/
- Added: app.js, seed.js, package.json, package-lock.json, .gitignore, .env.example, README.md
- Added: models/Product.js, routes/products.js, routes/admin.js, middleware/requireAdmin.js
- Added: views/index.ejs, views/product.ejs, views/404.ejs, views/500.ejs
- Added: views/partials/header.ejs, footer.ejs, product-card.ejs, stock-label.ejs, messages.ejs, admin-bar.ejs
- Added: views/admin/login.ejs, products.ejs, form.ejs

## Reference website
eBay

## AI tools used
Claude
