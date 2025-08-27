import Sale from "../models/Sale.js";

export const addSale = async (req, res) => {
  try {
    const sale = new Sale(req.body);
    await sale.save();
    res.status(201).json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().populate("farmer").populate("shop");
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSalesByFarmer = async (req, res) => {
  try {
    const sales = await Sale.find({ farmer: req.params.farmerId })
      .populate("shop")
      .populate("farmer");
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSalesByShop = async (req, res) => {
  try {
    const sales = await Sale.find({ shop: req.params.shopId })
      .populate("farmer")
      .populate("shop");
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
