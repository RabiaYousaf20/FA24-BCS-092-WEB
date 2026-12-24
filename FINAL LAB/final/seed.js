// seed.js - run with: npm run seed
// Roll number FA24-BCS-092: N = 92, so P = (92 mod 5) + 8 = 10 products
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  { name: "Bose Solo Soundbar 2 Home Theater, Certified Refurbished",
    price: 94.0, category: "Electronics", stock: 10,
    image: "/assets/a/p1.webp",
    description: "Compact soundbar that makes TV dialogue clearer and adds fuller sound to movies and music. Certified refurbished." },
  { name: "Apple iPhone 17 Pro, US Version, 256GB, eSIM, 6.3\" - Fully Unlocked",
    price: 949.99, category: "Electronics", stock: 15,
    image: "/assets/a/p2.webp",
    description: "Fully unlocked 256GB iPhone 17 Pro with a 6.3-inch display and eSIM support. US version." },
  { name: "Samsung Galaxy Z Fold7 512GB F966U Unlocked - Excellent",
    price: 937.99, category: "Electronics", stock: 3,
    image: "/assets/a/p3.webp",
    description: "Foldable 512GB Galaxy Z Fold7, unlocked and in excellent condition." },
  { name: "Apple AirPods Pro With Wireless Magsafe Charging Case",
    price: 94.76, category: "Electronics", stock: 25,
    image: "/assets/a/p4.webp",
    description: "AirPods Pro with active noise cancellation and a MagSafe wireless charging case." },
  { name: "Shark Stratos Cordless Vacuum, Clean Sense IQ & DuoClean",
    price: 139.0, category: "Home & Garden", stock: 0,
    image: "/assets/a/p5.webp",
    description: "Cordless stick vacuum with Clean Sense IQ and DuoClean technology for carpets and hard floors." },
  { name: "Robot Vacuum and Mop Combo with Self-Emptying Base",
    price: 369.0, category: "Home & Garden", stock: 8,
    image: "/assets/a/p6.jpg",
    description: "Robot vacuum and mop in one, with a self-emptying base for hands-free cleaning." },
  { name: "Wireless Noise Cancelling Over-Ear Headphones - Black",
    price: 219.0, category: "Electronics", stock: 2,
    image: "/assets/a/p9.jpg",
    description: "Over-ear Bluetooth headphones with active noise cancelling and comfortable all-day wear." },
  { name: "Smart Watch Series 10, GPS, 46mm - Certified Refurbished",
    price: 249.0, category: "Electronics", stock: 12,
    image: "/assets/a/p8.jpg",
    description: "46mm GPS smart watch with fitness and health tracking. Certified refurbished." },
  { name: "Premium All-Weather Car Floor Mats – Universal Fit",
    price: 39.99, category: "Car Accessories", stock: 20,
    image: "/assets/floor_mat.png",
    description: "Protect your vehicle's interior with these durable all-weather car floor mats. The textured surface helps trap dirt, mud and moisture, while the flexible material is easy to clean and designed for everyday use." },
  { name: "Waterproof Car Seat Covers - Front Pair",
    price: 49.99, category: "Car Accessories", stock: 6,
    image: "/assets/seat.png",
    description: "Water-resistant front seat covers that protect against spills, dirt and daily wear." }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});        // delete first, so running twice never makes duplicates
  await Product.insertMany(products);
  console.log(products.length + " products inserted.");
  await mongoose.disconnect();
}

seed().catch(function (err) {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
