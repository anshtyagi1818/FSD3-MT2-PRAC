const Item = require("../models/Item");

const getDashboardStats = async (req, res, next) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Returned" })
    ]);
    res.json({ total, lost, found, open, returned });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
