const { Rating, Store } = require("../models");

// Submit or update rating
exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    let existingRating = await Rating.findOne({ where: { storeId, userId } });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
      return res.json({ message: "Rating updated", existingRating });
    }

    const newRating = await Rating.create({ storeId, userId, rating });
    res.status(201).json({ message: "Rating submitted", newRating });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
