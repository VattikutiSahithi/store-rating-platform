const express = require("express");
const router = express.Router();
const { getUsers, getUser, updatePassword } = require("../controllers/userController");
const { authenticate } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

router.get("/", authenticate, authorizeRoles("admin"), getUsers);
router.get("/:id", authenticate, getUser);
router.put("/password", authenticate, updatePassword);

module.exports = router;
