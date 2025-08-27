import express from "express";
import { addSale, getAllSales, getSalesByFarmer, getSalesByShop } from "../controllers/saleController.js";

const router = express.Router();

router.post("/", addSale);
router.get("/", getAllSales);
router.get("/farmer/:farmerId", getSalesByFarmer);
router.get("/shop/:shopId", getSalesByShop);

export default router;
