const mongoose = require("mongoose");
const Item = require("../models/Item");

const createItem = async (req, res, next) => {
  try {
    const item = await Item.create({ ...req.body, status: "Open" });
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

const getItems = async (req, res, next) => {
  try {
    const { search, type, category } = req.query;
    const filter = {};
    if (search) filter.itemName = { $regex: search, $options: "i" };
    if (type) filter.reportType = type;
    if (category) filter.category = category;

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

const getItemById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
};

const updateItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const allowedFields = [
      "itemName", "description", "reportType", "category", "location",
      "reportDate", "studentName", "rollNumber", "contactEmail", "status"
    ];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const item = await Item.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json({ message: "Item report deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createItem, getItems, getItemById, updateItem, deleteItem };
