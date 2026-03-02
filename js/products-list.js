// js/data.js
const products = [
  {
    id: 1,
    name: "Smart Watch Pro",
    price: 4999,
    category: "Electronics",
    rating: 4.5,
    stock: 15,
    description:
      "Advanced smartwatch with health tracking, GPS, and 7-day battery life.",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },
  {
    id: 2,
    name: "Running Shoes Elite",
    price: 3499,
    category: "Footwear",
    rating: 4.2,
    stock: 20,
    description:
      "Lightweight running shoes with superior cushioning and breathability.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 3,
    name: "Wireless Earbuds",
    price: 2999,
    category: "Electronics",
    rating: 4.3,
    stock: 25,
    description:
      "True wireless earbuds with active noise cancellation and 24h battery.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 1999,
    category: "Accessories",
    rating: 4.4,
    stock: 12,
    description:
      "Premium leather backpack with laptop compartment and USB port.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
  },
  {
    id: 5,
    name: "Fitness Tracker",
    price: 2499,
    category: "Electronics",
    rating: 4.1,
    stock: 18,
    description:
      "Waterproof fitness tracker with heart rate monitor and sleep tracking.",
    image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288",
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 1499,
    category: "Accessories",
    rating: 4.6,
    stock: 30,
    description: "Polarized sunglasses with UV protection and stylish design.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  },
  {
    id: 7,
    name: "Gaming Mouse",
    price: 1999,
    category: "Electronics",
    rating: 4.4,
    stock: 22,
    description: "RGB gaming mouse with 16000 DPI and programmable buttons.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
  },
  {
    id: 8,
    name: "Yoga Mat",
    price: 999,
    category: "Fitness",
    rating: 4.3,
    stock: 35,
    description: "Non-slip yoga mat with carrying strap and alignment lines.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f",
  },
  {
    id: 9,
    name: "Coffee Maker",
    price: 3999,
    category: "Home",
    rating: 4.5,
    stock: 10,
    description: "Programmable coffee maker with thermal carafe and timer.",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6",
  },
  {
    id: 10,
    name: "Desk Lamp",
    price: 1299,
    category: "Home",
    rating: 4.2,
    stock: 28,
    description:
      "LED desk lamp with wireless charging and adjustable brightness.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
  },
  {
    id: 11,
    name: "Water Bottle",
    price: 599,
    category: "Accessories",
    rating: 4.1,
    stock: 50,
    description: "Insulated stainless steel water bottle, keeps cold for 24h.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
  },
  {
    id: 12,
    name: "Notebook Set",
    price: 399,
    category: "Stationery",
    rating: 4.4,
    stock: 45,
    description:
      "Set of 3 premium notebooks with hardcover and ribbon markers.",
    image:
      "https://www.nicepng.com/png/detail/115-1156897_open-notebook-png-notebook.png",
  },
];

// Export for use in other files
if (typeof module !== "undefined" && module.exports) {
  module.exports = products;
}
