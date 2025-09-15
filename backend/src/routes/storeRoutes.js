const express = require("express");
const router = express.Router();
const { addStore, getStores } = require("../controllers/storeController");
const { authenticate } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

router.post("/", authenticate, authorizeRoles("admin"), addStore);
router.get("/", authenticate, getStores);

module.exports = router;
