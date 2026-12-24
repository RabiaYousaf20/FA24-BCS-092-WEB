
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("./db");
const Product = require("./models/Product");

async function seed() {
  await connectDB();

  const file = path.join(__dirname, "..", "products.json");
  const products = JSON.parse(fs.readFileSync(file, "utf8"));

  // MongoDB makes its own _id, so we drop the old numeric id from the file
  const docs = products.map(function (p) {
    return {
      name: p.name,
      price: p.price,
      oldPrice: p.oldPrice,
      image: p.image,
      category: p.category,
      description: p.description
    };
  });

  await Product.deleteMany({});
  await Product.insertMany(docs);

  console.log(docs.length + " products inserted.");
  await mongoose.disconnect();
}

seed().catch(function (err) {
  console.error("Seed failed:", err.message);
  process.exit(1);
});