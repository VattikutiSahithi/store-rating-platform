const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");
const { validatePassword, validateEmail, validateName, validateAddress } = require("../utils/validators");

// Middleware to validate signup data
const validateSignupData = (req, res, next) => {
  const { name, email, password, address } = req.body;
  
  if (!validateName(name)) {
    return res.status(400).json({ message: "Name must be between 20 and 60 characters" });
  }
  
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Must be a valid email address" });
  }
  
  if (!validatePassword(password)) {
    return res.status(400).json({ message: "Password must be 8-16 characters with at least one uppercase letter and one special character" });
  }
  
  if (!validateAddress(address)) {
    return res.status(400).json({ message: "Address must be under 400 characters" });
  }
  
  next();
};

router.post("/signup", validateSignupData, signup);
router.post("/login", login);

module.exports = router;
