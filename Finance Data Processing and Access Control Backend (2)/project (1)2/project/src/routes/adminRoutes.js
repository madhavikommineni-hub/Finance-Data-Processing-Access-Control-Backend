const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getUsers,
  updateRole,
  toggleUser,
} = require("../controllers/adminController");

// Get all users (admin only)
router.get("/users", auth, authorize("admin"), getUsers);

// Update user role
router.put("/users/:id/role", auth, authorize("admin"), updateRole);

// Activate / Deactivate user
router.put("/users/:id/toggle", auth, authorize("admin"), toggleUser);

module.exports = router;