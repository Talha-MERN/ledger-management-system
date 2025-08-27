import express from "express";
import { addFarmer, getFarmers } from "../controllers/farmerController.js";

const router = express.Router();

router.post("/", addFarmer);
router.get("/", getFarmers);

export default router;
