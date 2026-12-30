const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    name: "Monstera Deliciosa (Swiss Cheese Plant)",
    category: "plants",
    price: 499,
    stock: 20,
    image: "/images/p1.jpg",
    description:
      "A beautiful tropical indoor plant with large green leaves and unique natural patterns."
  },
  {
    name: "Snake Plant (Sansevieria Trifasciata)",
    category: "plants",
    price: 399,
    stock: 20,
    image: "/images/p2.jpg",
    description:
      "A hardy and low-maintenance indoor plant with tall attractive leaves."
  },
  {
    name: "Chinese Money Plant (Pilea Peperomioides)",
    category: "plants",
    price: 349,
    stock: 20,
    image: "/images/p3.jpg",
    description:
      "A compact indoor plant with beautiful round coin-shaped leaves."
  },
  {
    name: "ZZ Plant (Zamioculcas Zamiifolia)",
    category: "plants",
    price: 449,
    stock: 20,
    image: "/images/p4.jpg",
    description:
      "An elegant and durable indoor plant with glossy green leaves."
  },
  {
    name: "Fiddle Leaf Fig (Ficus Lyrata)",
    category: "plants",
    price: 699,
    stock: 20,
    image: "/images/p5.jpg",
    description:
      "A popular decorative indoor plant with large violin-shaped leaves."
  },
  {
    name: "Golden Pothos (Epipremnum Aureum)",
    category: "plants",
    price: 299,
    stock: 20,
    image: "/images/p6.jpg",
    description:
      "A fast-growing trailing plant with attractive green and golden leaves."
  },
  {
    name: "Calathea Orbifolia",
    category: "plants",
    price: 599,
    stock: 20,
    image: "/images/p7.jpg",
    description:
      "A stunning tropical indoor plant with large rounded patterned leaves."
  },
  {
    name: "Spider Plant (Chlorophytum Comosum)",
    category: "plants",
    price: 299,
    stock: 20,
    image: "/images/p8.jpg",
    description:
      "An easy-care indoor plant with long arching leaves."
  },
  {
    name: "Anthurium (Anthurium Andraeanum)",
    category: "plants",
    price: 549,
    stock: 20,
    image: "/images/p9.jpg",
    description:
      "A beautiful flowering indoor plant with glossy leaves and attractive flowers."
  },
  {
    name: "Phalaenopsis Orchid (Moth Orchid)",
    category: "plants",
    price: 799,
    stock: 20,
    image: "/images/p10.jpg",
    description:
      "A graceful flowering orchid with elegant blooms."
  },
  {
    name: "Calathea / Stromanthe (Prayer Plant)",
    category: "plants",
    price: 499,
    stock: 20,
    image: "/images/p11.jpg",
    description:
      "A decorative tropical plant with colourful patterned leaves."
  },
  {
    name: "Alocasia Polly (Alocasia Amazonica)",
    category: "plants",
    price: 649,
    stock: 20,
    image: "/images/p12.jpg",
    description:
      "A striking ornamental indoor plant with arrow-shaped leaves."
  },

  {
    name: "Ceramic Plant Pot",
    category: "pots",
    price: 399,
    stock: 20,
    image: "/images/pot1.jpg",
    description:
      "A stylish ceramic plant pot with a smooth finish, perfect for indoor plants."
  },
  {
    name: "Ceramic White Pot",
    category: "pots",
    price: 349,
    stock: 20,
    image: "/images/pot2.jpg",
    description:
      "A simple and elegant white ceramic pot that complements any plant."
  },
  {
    name: "Terracotta Pot",
    category: "pots",
    price: 199,
    stock: 20,
    image: "/images/pot3.jpg",
    description:
      "A traditional terracotta pot suitable for growing a variety of plants."
  },
  {
    name: "Hanging Plant Pot",
    category: "pots",
    price: 299,
    stock: 20,
    image: "/images/pot4.jpg",
    description:
      "A decorative hanging plant pot ideal for balconies and indoor spaces."
  },
  {
    name: "Decorative Planter",
    category: "pots",
    price: 449,
    stock: 20,
    image: "/images/pot5.jpg",
    description:
      "A beautiful decorative planter designed to add an elegant touch to your space."
  },
  {
    name: "Round Plastic Pot",
    category: "pots",
    price: 149,
    stock: 20,
    image: "/images/pot6.jpg",
    description:
      "A lightweight and durable round plastic pot suitable for everyday gardening."
  },
  {
    name: "Self Watering Pot",
    category: "pots",
    price: 499,
    stock: 20,
    image: "/images/pot7.jpg",
    description:
      "A convenient self-watering pot designed to provide plants with consistent moisture."
  },
  {
    name: "Marble Finish Pot",
    category: "pots",
    price: 549,
    stock: 20,
    image: "/images/pot8.jpg",
    description:
      "A premium-looking planter with a beautiful marble finish."
  },
  {
    name: "Mini Table Pot",
    category: "pots",
    price: 179,
    stock: 20,
    image: "/images/pot9.jpg",
    description:
      "A compact plant pot perfect for small plants and succulents."
  },
  {
    name: "Square Garden Pot",
    category: "pots",
    price: 299,
    stock: 20,
    image: "/images/pot10.jpg",
    description:
      "A sturdy square-shaped garden pot suitable for growing plants."
  },
  {
    name: "Colorful Plant Pot",
    category: "pots",
    price: 249,
    stock: 20,
    image: "/images/pot11.jpg",
    description:
      "A colourful and attractive plant pot designed to brighten your garden."
  },

  {
    name: "Osmocote / Controlled-Release Granules",
    category: "fertilizers",
    price: 499,
    stock: 20,
    image: "/images/f1.jpg",
    description:
      "Controlled-release fertilizer granules that gradually provide nutrients to plants."
  },

  {
    name: "Alluvial Soil",
    category: "soil",
    price: 249,
    stock: 20,
    image: "/images/Alluvial Soil.jpg",
    description: "A nutrient-rich soil suitable for general gardening."
  },
  {
    name: "Black Soil (Regur)",
    category: "soil",
    price: 229,
    stock: 20,
    image: "/images/Black Soil (Regur).jpg",
    description: "Rich black soil suitable for many garden plants."
  },
  {
    name: "Cactus & Succulent Soil",
    category: "soil",
    price: 299,
    stock: 20,
    image: "/images/Cactus & Succulent Soil.jpg",
    description:
      "A well-draining soil mix specially suited for cactus and succulents."
  },
  {
    name: "Chalky Calcareous Soil",
    category: "soil",
    price: 249,
    stock: 20,
    image: "/images/Chalky_(Calcareous)_Soil.jpg",
    description: "Chalky soil suitable for selected garden plants."
  },
  {
    name: "Clay Soil",
    category: "soil",
    price: 219,
    stock: 20,
    image: "/images/Clay_Soil.jpg",
    description:
      "Dense soil suitable for plants that prefer moisture-retaining soil."
  },
  {
    name: "Loam Soil",
    category: "soil",
    price: 279,
    stock: 20,
    image: "/images/loam_soil.jpg",
    description:
      "Balanced soil suitable for a wide range of garden plants."
  },
  {
    name: "Peat Mix",
    category: "soil",
    price: 299,
    stock: 20,
    image: "/images/peat_mix.jpg",
    description:
      "A lightweight growing medium suitable for plants and seedlings."
  },
  {
    name: "Red Soil",
    category: "soil",
    price: 229,
    stock: 20,
    image: "/images/Red Soil.jpg",
    description:
      "Natural red soil suitable for different gardening applications."
  },
  {
    name: "Sandy Soil",
    category: "soil",
    price: 219,
    stock: 20,
    image: "/images/Sandy_Soil.jpg",
    description:
      "Fast-draining soil suitable for plants that dislike excess moisture."
  },
  {
    name: "Silt Soil",
    category: "soil",
    price: 239,
    stock: 20,
    image: "/images/Silt Soil.jpg",
    description:
      "Fine-textured soil suitable for various gardening uses."
  },
  {
    name: "Standard Potting Mix",
    category: "soil",
    price: 299,
    stock: 20,
    image: "/images/Standard_Potting_Mix.jpg",
    description:
      "A general-purpose potting mix for indoor and outdoor plants."
  },
  {
    name: "Forest Leaf Mold Soil",
    category: "soil",
    price: 279,
    stock: 20,
    image: "/images/Forest_Leaf Mold Soil.jpg",
    description:
      "Organic leaf-based soil suitable for gardening and plant growth."
  },

  {
    name: "Natural Pest Control Spray",
    category: "pest-control",
    price: 299,
    stock: 20,
    image: "/images/pest.jpg",
    description:
      "A natural pest control solution for protecting plants from common garden pests."
  }
];
  // =========================
// SEEDS
// =========================

for (let i = 1; i <= 30; i++) {
  products.push({
    name: `Garden Seed ${i}`,
    category: "seeds",
    price: 99 + (i - 1) * 10,
    stock: 20,
    image: `/images/s${i}.jpg`,
    description:
      "Quality garden seeds suitable for growing healthy plants at home."
  });
}


// =========================
// TOOLS
// =========================

for (let i = 1; i <= 16; i++) {
  products.push({
    name: `Gardening Tool ${i}`,
    category: "tools",
    price: 249 + (i - 1) * 30,
    stock: 20,
    image: `/images/tools${i}.jpg`,
    description:
      "A useful gardening tool designed to make everyday gardening easier."
  });
}


// =========================
// WATERING
// =========================

for (let i = 1; i <= 17; i++) {
  products.push({
    name: `Watering Product ${i}`,
    category: "watering",
    price: 249 + (i - 1) * 25,
    stock: 20,
    image: `/images/d${i}.${i === 6 ? "png" : "jpg"}`,
    description:
      "A practical watering product for maintaining healthy and hydrated plants."
  });
}


// =========================
// GARDENING DECOR
// =========================

for (let i = 1; i <= 25; i++) {
  products.push({
    name: `Garden Decor ${i}`,
    category: "decor",
    price: 399 + (i - 1) * 30,
    stock: 20,
    image: `/images/decor${i}.jpg`,
    description:
      "A decorative gardening item designed to add beauty and character to your green space."
  });
}


async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    await Product.deleteMany({});

    console.log("Old products removed");

    const insertedProducts = await Product.insertMany(products);

    console.log(
      `${insertedProducts.length} products added successfully`
    );

    process.exit(0);
  } catch (error) {
    console.log("Seeding error:", error);
    process.exit(1);
  }
}

seedProducts();