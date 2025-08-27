import mongoose from "mongoose";

const farmerSchema = new mongoose.Schema({
  farmerName: { type: String, required: true },
  address: String,
  phone: String,
});

const Farmer = mongoose.model("Farmer", farmerSchema);
export default Farmer;
