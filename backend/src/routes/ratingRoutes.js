const express = require("express");
const router = express.Router();
const { submitRating } = require("../controllers/ratingController");
const { authenticate } = require("../middlewares/authMiddleware");

router.post("/", authenticate, submitRating);

module.exports = router;
