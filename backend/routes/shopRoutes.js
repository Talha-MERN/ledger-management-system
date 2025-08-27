import express from "express";
import { addShop, getShops } from "../controllers/shopController.js";

const router = express.Router();

router.post("/", addShop);
router.get("/", getShops);

export default router;
