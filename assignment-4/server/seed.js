const mongoose = require("mongoose");
const config = require("config");
const Product = require("./models/Product");

const products = [
  {
    name: "Nike Air Max Plus",
    subtitle: "Men's Shoes",
    price: 175,
    image: "/images/air-max-plus.jpg",
    tag: "Best Seller",
  },
  {
    name: "Nike Vomero 18",
    subtitle: "Men's Shoes",
    price: 150,
    image: "/images/vomero-18.jpg",
    tag: "Just In",
  },
  {
    name: "Air Jordan Max Aura",
    subtitle: "Men's Shoes",
    price: 130,
    image: "/images/jordan-max-aura.jpg",
    tag: "",
  },
  {
    name: "Nike Dunk Low",
    subtitle: "Men's Shoes",
    price: 120,
    image: "/images/dunk-low.jpg",
    tag: "Best Seller",
  },
  {
    name: "LeBron Witness",
    subtitle: "Men's Shoes",
    price: 140,
    image: "/images/lebron-witness.jpg",
    tag: "",
  },
  {
    name: "Nike Hyperspeed Court",
    subtitle: "Men's Shoes",
    price: 110,
    image: "/images/hyperspeed-court.jpg",
    tag: "Just In",
  },
  {
    name: "Nike Air Zoom Pegasus",
    subtitle: "Men's Shoes",
    price: 130,
    image: "/images/air-zoom-pegasus.jpg",
    tag: "",
  },
];

const seed = async () => {
  const mongoURI = config.get("mongoURI");

  if (!mongoURI.includes("localhost") && !mongoURI.includes("127.0.0.1")) {
    console.error("Refusing to seed: the database is not local");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI);
    await Product.deleteMany({});
    const added = await Product.insertMany(products);
    console.info(`${added.length} products added`);
  } catch (err) {
    console.error("Seeding failed:", err.message);
  }

  await mongoose.disconnect();
};

seed();
