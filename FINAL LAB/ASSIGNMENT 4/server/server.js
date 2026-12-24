// server.js - starts the Express app
require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./db");
const logger = require("./middleware/logger");

const app = express();


app.use(express.json());   // lets us read JSON bodies as req.body
app.use(logger);           // our custom request logger


app.use("/api/products", require("./routes/products"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));


app.use("/api", function (req, res) {
  res.status(404).json({ error: "API route not found." });
});


app.use("/server", function (req, res) {
  res.status(404).send("Not found");
});


app.use(express.static(path.join(__dirname, "..")));


const PORT = process.env.PORT || 3000;
connectDB()
  .then(function () {
    app.listen(PORT, function () {
      console.log("Server running at http://localhost:" + PORT);
    });
  })
  .catch(function (err) {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });