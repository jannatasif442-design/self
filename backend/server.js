require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const ADMIN_USERNAME =
  process.env.ADMIN_USERNAME || "admin";

const ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD || "admin123";

// ===============================
// MongoDB
// ===============================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.log(
      "MongoDB connection failed:",
      error.message
    );
  });

// ===============================
// Home
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "SBJ Backend is running successfully!",
  });
});

// ===============================
// Admin Login
// ===============================

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    return res.json({
      success: true,
      message: "Admin login successful",
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid username or password",
  });
});

// ===============================
// Products
// ===============================

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({});

    console.log(
      "Products sent:",
      products.length
    );

    res.json(products);
  } catch (error) {
    console.log(
      "Products error:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
    });
  }
});

// ===============================
// Create Order
// ===============================

app.post("/api/orders", async (req, res) => {
  try {
    const {
      customer,
      items,
      total,
    } = req.body;

    if (!customer) {
      return res.status(400).json({
        message:
          "Customer information is required",
      });
    }

    if (
      !customer.name ||
      !customer.phone ||
      !customer.email ||
      !customer.city ||
      !customer.address
    ) {
      return res.status(400).json({
        message:
          "Complete customer information is required",
      });
    }

    if (
      !items ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    if (typeof total !== "number") {
      return res.status(400).json({
        message: "Invalid order total",
      });
    }

    const order = await Order.create({
      customer,
      items,
      total,
      paymentMethod:
        "Cash on Delivery",
      status: "Pending",
    });

    console.log(
      "Order saved successfully:",
      order._id
    );

    res.status(201).json({
      message:
        "Order placed successfully!",
      order,
    });
  } catch (error) {
    console.log(
      "ORDER ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Failed to place order",
      error: error.message,
    });
  }
});

// ===============================
// Get All Orders
// ===============================

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find({})
      .sort({
        createdAt: -1,
      });

    res.json(orders);
  } catch (error) {
    console.log(
      "Orders error:",
      error.message
    );

    res.status(500).json({
      message:
        "Failed to fetch orders",
      error: error.message,
    });
  }
});

// ===============================
// Update Order Status
// ===============================

app.put(
  "/api/orders/:id/status",
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "Pending",
        "Confirmed",
        "Shipped",
        "Delivered",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        return res.status(400).json({
          message:
            "Invalid order status",
        });
      }

      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            status,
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

      res.json({
        message:
          "Order status updated successfully",
        order,
      });
    } catch (error) {
      console.log(
        "Status update error:",
        error.message
      );

      res.status(500).json({
        message:
          "Failed to update order status",
        error: error.message,
      });
    }
  }
);

// ===============================
// Start Server
// ===============================

app.listen(PORT, () => {
  console.log(
    `Backend server running on http://localhost:${PORT}`
  );
});