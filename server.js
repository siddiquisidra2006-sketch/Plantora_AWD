const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Product = require("./models/Product");
const Order = require("./models/Order");
const Customer = require("./models/Customer");
const Supplier = require("./models/Supplier");

const app = express();

app.use(cors());
app.use(express.json());


// =====================================================
// MONGODB CONNECTION
// =====================================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });


// =====================================================
// HOME
// =====================================================

app.get("/", (req, res) => {
  res.send("Plantora Backend is running 🌱");
});


// =====================================================
// PRODUCT MANAGEMENT
// =====================================================


// =====================================================
// GET ALL PRODUCTS
// =====================================================

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1,
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// =====================================================
// GET PRODUCTS OF A SUPPLIER
// =====================================================

app.get("/api/products/supplier/:supplierId", async (req, res) => {
  try {
    const products = await Product.find({
      supplier: req.params.supplierId,
    }).sort({
      createdAt: -1,
    });

    res.json(products);
  } catch (error) {
    console.error("Supplier products error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// =====================================================
// ADD PRODUCT
// =====================================================

app.post("/api/products", async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      quantity,
      image,
      description,
      status,
      supplier,
    } = req.body;

    const product = await Product.create({
      name,
      category,
      price: Number(price || 0),
      quantity: Number(quantity || 0),
      image: image || "",
      description: description || "",
      status: status || "Active",
      supplier: supplier || null,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Add product error:", error);

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// UPDATE PRODUCT NAMES
// =====================================================
//
// This route MUST be before:
// /api/products/:id
//
// It updates the name according to the image filename.
// =====================================================

app.get("/api/products/update-names", async (req, res) => {
  try {
    const products = await Product.find();

    const nameMap = {

      // =================================================
      // PLANTS
      // =================================================

      plant1:
        "Monstera Deliciosa (Swiss Cheese Plant)",

      plant2:
        "Snake Plant (Sansevieria Trifasciata)",

      plant3:
        "Chinese Money Plant (Pilea Peperomioides)",

      plant4:
        "ZZ Plant (Zamioculcas Zamiifolia)",

      plant5:
        "Fiddle Leaf Fig (Ficus Lyrata)",

      plant6:
        "Golden Pothos (Epipremnum Aureum)",

      plant7:
        "Calathea Orbifolia",

      plant8:
        "Spider Plant (Chlorophytum Comosum)",

      plant9:
        "Anthurium (Anthurium Andraeanum)",

      plant10:
        "Phalaenopsis Orchid (Moth Orchid)",

      plant11:
        "Calathea / Stromanthe (Prayer Plant)",

      plant12:
        "Alocasia Polly (Alocasia Amazonica)",


      // =================================================
      // POTS & PLANTERS
      // =================================================

      pot1:
        "Ceramic Plant Pot",

      pot2:
        "Ceramic White Pot",

      pot3:
        "Terracotta Pot",

      pot4:
        "Hanging Plant Pot",

      pot5:
        "Decorative Planter",

      pot6:
        "Round Plastic Pot",

      pot7:
        "Self Watering Pot",

      pot8:
        "Marble Finish Pot",

      pot9:
        "Mini Table Pot",

      pot10:
        "Square Garden Pot",

      pot11:
        "Colorful Plant Pot",


      // =================================================
      // SOIL
      // =================================================

      soil1:
        "Alluvial Soil",

      soil2:
        "Black Soil (Regur)",

      soil3:
        "Cactus & Succulent Soil",

      soil4:
        "Chalky Calcareous Soil",

      soil5:
        "Clay Soil",

      soil6:
        "Loam Soil",

      soil7:
        "Peat Mix",

      soil8:
        "Red Soil",

      soil9:
        "Sandy Soil",

      soil10:
        "Silt Soil",

      soil11:
        "Standard Potting Mix",

      soil12:
        "Forest Leaf Mold Soil",


      // =================================================
      // SEEDS
      // =================================================

      seed1:
        "Garden Seed 1",

      seed2:
        "Garden Seed 2",

      seed3:
        "Garden Seed 3",

      seed4:
        "Garden Seed 4",

      seed5:
        "Garden Seed 5",

      seed6:
        "Garden Seed 6",

      seed7:
        "Garden Seed 7",

      seed8:
        "Garden Seed 8",


      // =================================================
      // FERTILIZERS
      // =================================================

      fertilizer1:
        "Organic Plant Fertilizer",

      fertilizer2:
        "Vermicompost Fertilizer",

      fertilizer3:
        "Liquid Plant Fertilizer",

      fertilizer4:
        "All Purpose Garden Fertilizer",


      // =================================================
      // TOOLS
      // =================================================

      tool1:
        "Gardening Tool 1",

      tool2:
        "Gardening Tool 2",

      tool3:
        "Gardening Tool 3",

      tool4:
        "Gardening Tool 4",

      tool5:
        "Gardening Tool 5",

      tool6:
        "Gardening Tool 6",


      // =================================================
      // WATERING
      // =================================================

      watering1:
        "Watering Can 1",

      watering2:
        "Watering Can 2",

      watering3:
        "Watering Can 3",

      watering4:
        "Watering Can 4",


      // =================================================
      // PEST CONTROL
      // =================================================

      pest1:
        "Pest Control 1",

      pest2:
        "Pest Control 2",

      pest3:
        "Pest Control 3",

      pest4:
        "Pest Control 4",


      // =================================================
      // GARDENING DECOR
      // =================================================

      decor1:
        "Decorative Item 1",

      decor2:
        "Decorative Item 2",

      decor3:
        "Decorative Item 3",

      decor4:
        "Decorative Item 4",

      decor5:
        "Decorative Item 5",

      decor6:
        "Decorative Item 6",
    };


    let updated = 0;


    for (const product of products) {

      if (!product.image) {
        continue;
      }


      // Example:
      //
      // /images/plant1.jpg
      //
      // becomes:
      //
      // plant1

      const imageName = product.image
        .split("/")
        .pop()
        .split(".")[0]
        .toLowerCase();


      if (nameMap[imageName]) {

        product.name = nameMap[imageName];

        await product.save();

        updated++;
      }
    }


    res.json({
      message: "Product names updated successfully",
      updated: updated,
    });

  } catch (error) {

    console.error(
      "Product name update error:",
      error
    );

    res.status(500).json({
      message: "Unable to update product names",
    });
  }
});
// =====================================================
// UPDATE SUPPLIER PRODUCT
// =====================================================

app.put(
  "/api/products/supplier/:supplierId/:productId",
  async (req, res) => {
    try {
      const {
        name,
        category,
        price,
        quantity,
        image,
        description,
        status,
      } = req.body;

      const product = await Product.findOneAndUpdate(
        {
          _id: req.params.productId,
          supplier: req.params.supplierId,
        },
        {
          name,
          category,
          price: Number(price || 0),
          quantity: Number(quantity || 0),
          image: image || "",
          description: description || "",
          status: status || "Active",
        },
        {
          new: true,
          runValidators: true,
        }
      );

      if (!product) {
        return res.status(404).json({
          message:
            "Product not found or this product does not belong to this supplier.",
        });
      }

      res.json(product);
    } catch (error) {
      console.error("Supplier product update error:", error);

      res.status(400).json({
        message: error.message,
      });
    }
  }
);

// =====================================================
// UPDATE PRODUCT
// =====================================================

app.put("/api/products/:id", async (req, res) => {
  try {

    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );


    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }


    res.json(product);

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// DELETE PRODUCT
// =====================================================

app.delete("/api/products/:id", async (req, res) => {
  try {

    const product =
      await Product.findByIdAndDelete(
        req.params.id
      );


    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }


    res.json({
      message: "Product deleted successfully",
    });

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// GET SINGLE PRODUCT
// =====================================================

app.get("/api/products/:id", async (req, res) => {
  try {

    const product =
      await Product.findById(req.params.id);


    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }


    res.json(product);

  } catch (error) {

    res.status(400).json({
      message: "Invalid product ID",
    });
  }
});


// =====================================================
// SUPPLIER MANAGEMENT
// =====================================================


// =====================================================
// REGISTER SUPPLIER
// =====================================================

app.post("/api/suppliers/register", async (req, res) => {
  try {

    const {
      businessName,
      name,
      email,
      phone,
      password,
      address,
      city,
      state,
      pincode,
    } = req.body;


    if (
      !businessName ||
      !name ||
      !email ||
      !phone ||
      !password ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        message:
          "Please fill all supplier details.",
      });
    }


    const existingSupplier =
      await Supplier.findOne({
        email: email.toLowerCase(),
      });


    if (existingSupplier) {
      return res.status(400).json({
        message:
          "Supplier with this email already exists.",
      });
    }


    const supplier =
      await Supplier.create({

        businessName,

        name,

        email:
          email.toLowerCase(),

        phone,

        password,

        address,

        city,

        state,

        pincode,

        role: "supplier",
      });


    res.status(201).json({

      message:
        "Supplier registered successfully.",

      supplier,
    });

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// GET ALL SUPPLIERS
// =====================================================

app.get("/api/suppliers", async (req, res) => {
  try {

    const suppliers =
      await Supplier.find()
        .select("-password")
        .sort({
          createdAt: -1,
        });


    res.json(suppliers);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});


// =====================================================
// DELETE SUPPLIER
// =====================================================

app.delete("/api/suppliers/:id", async (req, res) => {
  try {

    const supplier =
      await Supplier.findByIdAndDelete(
        req.params.id
      );


    if (!supplier) {
      return res.status(404).json({
        message: "Supplier not found.",
      });
    }


    res.json({
      message:
        "Supplier deleted successfully.",
    });

  } catch (error) {

    res.status(400).json({
      message:
        "Invalid supplier ID.",
    });
  }
});


// =====================================================
// ORDER MANAGEMENT
// =====================================================


// =====================================================
// CREATE ORDER
// =====================================================

app.post("/api/orders", async (req, res) => {
  try {

    const order =
      await Order.create(req.body);


    res.status(201).json(order);

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});

// ===============================
// SUPPLIER PRODUCT ORDERS
// ===============================
app.get("/api/orders/supplier/:supplierId", async (req, res) => {
  try {
    const supplierId = req.params.supplierId;

    // Find products belonging to this supplier
    const supplierProducts = await Product.find({
      supplier: supplierId,
    }).select("_id");

    const productIds = supplierProducts.map((product) =>
      product._id.toString()
    );

    // Get all orders
    const orders = await Order.find().sort({ createdAt: -1 });

    // Keep only orders containing this supplier's products
    const supplierOrders = orders.filter((order) => {
      if (!order.items || !Array.isArray(order.items)) {
        return false;
      }

      return order.items.some((item) => {
        const itemProductId =
          item.product?._id ||
          item.productId ||
          item.product;

        return (
          itemProductId &&
          productIds.includes(itemProductId.toString())
        );
      });
    });

    res.json(supplierOrders);
  } catch (error) {
    console.error("Supplier orders error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// =====================================================
// GET ALL ORDERS
// =====================================================

app.get("/api/orders", async (req, res) => {
  try {

    const orders =
      await Order.find()
        .sort({
          createdAt: -1,
        });


    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});


// =====================================================
// GET CUSTOMER ORDERS
// =====================================================

app.get(
  "/api/orders/customer/:email",
  async (req, res) => {

    try {

      const orders =
        await Order.find({
          "customer.email":
            req.params.email,
        })
        .sort({
          createdAt: -1,
        });


      res.json(orders);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  }
);


// =====================================================
// UPDATE ORDER STATUS
// =====================================================

app.put("/api/orders/:id", async (req, res) => {
  try {

    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
          runValidators: true,
        }
      );


    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }


    res.json(order);

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// CUSTOMER MANAGEMENT
// =====================================================


// =====================================================
// REGISTER CUSTOMER
// =====================================================

app.post("/api/customers/register", async (req, res) => {
  try {

    const {
      name,
      email,
      phone,
      password,
      address,
      city,
      state,
      pincode,
    } = req.body;


    if (
      !name ||
      !email ||
      !phone ||
      !password ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        message:
          "Please fill all customer details.",
      });
    }


    const existingCustomer =
      await Customer.findOne({
        email: email.toLowerCase(),
      });


    if (existingCustomer) {
      return res.status(400).json({
        message:
          "Customer with this email already exists.",
      });
    }


    const customer =
      await Customer.create({

        name,

        email:
          email.toLowerCase(),

        phone,

        password,

        address,

        city,

        state,

        pincode,

        role: "customer",
      });


    res.status(201).json({

      message:
        "Customer registered successfully.",

      customer,
    });

  } catch (error) {

    res.status(400).json({
      message: error.message,
    });
  }
});


// =====================================================
// GET ALL CUSTOMERS
// =====================================================

app.get("/api/customers", async (req, res) => {
  try {

    const customers =
      await Customer.find()
        .select("-password")
        .sort({
          createdAt: -1,
        });


    res.json(customers);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});


// =====================================================
// DELETE CUSTOMER
// =====================================================

app.delete("/api/customers/:id", async (req, res) => {
  try {

    const customer =
      await Customer.findByIdAndDelete(
        req.params.id
      );


    if (!customer) {
      return res.status(404).json({
        message: "Customer not found.",
      });
    }


    res.json({
      message:
        "Customer deleted successfully.",
    });

  } catch (error) {

    res.status(400).json({
      message:
        "Invalid customer ID.",
    });
  }
});

app.get("/api/admin/stats", async (req, res) => {
  try {

    const products = await Product.countDocuments();

    const orders = await Order.countDocuments();

    const customers = await Customer.countDocuments();

    const suppliers = await Supplier.countDocuments();

    res.json({
      products,
      orders,
      customers,
      suppliers,
    });

  } catch (error) {

    console.error(
      "Admin statistics error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load admin statistics.",
    });

  }
});

// =====================================================
// START SERVER
// =====================================================

const PORT =
  process.env.PORT || 5000;


app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );

});