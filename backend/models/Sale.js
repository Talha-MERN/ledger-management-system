import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer" },
  shop: { type: mongoose.Schema.Types.ObjectId, ref: "Shop" },
  date: { type: Date, default: Date.now },
});

const Sale = mongoose.model("Sale", saleSchema);
export default Sale;
