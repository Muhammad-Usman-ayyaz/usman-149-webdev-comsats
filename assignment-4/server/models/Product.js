const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: String,
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: String,
    tag: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
