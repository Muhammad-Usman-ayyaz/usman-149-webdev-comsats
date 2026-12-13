const mongoose = require("mongoose");
const config = require("config");
const Product = require("./models/Product");

const products = [
  {
    name: "Nike Air Max 90",
    subtitle: "Men's Shoes",
    price: 130,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Air+Max+90",
    tag: "Best Seller",
  },
  {
    name: "Nike Air Force 1",
    subtitle: "Men's Shoes",
    price: 115,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Air+Force+1",
    tag: "Best Seller",
  },
  {
    name: "Nike Pegasus 41",
    subtitle: "Men's Shoes",
    price: 140,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Pegasus+41",
    tag: "Just In",
  },
  {
    name: "Nike Dunk Low",
    subtitle: "Men's Shoes",
    price: 120,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Dunk+Low",
    tag: "",
  },
  {
    name: "Nike Vomero 17",
    subtitle: "Men's Shoes",
    price: 160,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Vomero+17",
    tag: "Just In",
  },
  {
    name: "Nike Blazer Mid '77",
    subtitle: "Men's Shoes",
    price: 105,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Blazer+Mid",
    tag: "",
  },
  {
    name: "Nike Invincible 3",
    subtitle: "Men's Shoes",
    price: 180,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Invincible+3",
    tag: "",
  },
  {
    name: "Air Jordan 1 Low",
    subtitle: "Men's Shoes",
    price: 125,
    image: "https://placehold.co/400x400/f5f5f5/111?text=Air+Jordan+1",
    tag: "Best Seller",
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
