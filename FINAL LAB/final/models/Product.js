const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be below 0"],
      cast: "Price must be a number"
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Electronics", "Home & Garden", "Car Accessories"]
    },
    image: { type: String },
    description: { type: String },
    stock: { type: Number, default: 10, min: [0, "Stock cannot be below 0"], cast: "Stock must be a number" }
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Product", productSchema);
