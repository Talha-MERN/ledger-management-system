import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import farmerRoutes from "./routes/farmerRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";
import saleRoutes from "./routes/saleRoutes.js";
import connectDB from "./db/config.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/sales", saleRoutes);

app.get("/", (req, res) => {
  res.send("Trader Ledger API is running...");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
