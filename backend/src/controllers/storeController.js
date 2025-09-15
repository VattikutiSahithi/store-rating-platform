const { Store, Rating, User } = require("../models");

// Add new store (admin only)
exports.addStore = async (req, res) => {
  try {
    const { name, email, address } = req.body;
    const store = await Store.create({ name, email, address });
    res.status(201).json(store);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// List all stores
exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      include: [{ model: Rating, include: [User] }],
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
