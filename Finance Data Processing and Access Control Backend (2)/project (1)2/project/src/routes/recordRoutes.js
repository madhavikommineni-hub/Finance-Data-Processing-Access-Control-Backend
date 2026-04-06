const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const { recordSchema, validate } = require("../middleware/validation");
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
  categoryTotals,
  recentActivity,
  monthlyTrends,
} = require("../controllers/recordController");

// Create record (only analyst & admin)
router.post("/", auth, authorize("admin", "analyst"), createRecord);

// Get all records (all roles)
router.get("/", auth, getRecords);

// Update record
router.put("/:id", auth, authorize("admin", "analyst"), updateRecord);

// Delete record
router.delete("/:id", auth, authorize("admin", "analyst"), deleteRecord);

// Dashboard APIs
router.get("/category-totals", auth, categoryTotals);
router.get("/recent", auth, recentActivity);
router.get("/monthly", auth, monthlyTrends);
router.post("/", auth, authorize("admin", "analyst"), validate(recordSchema), createRecord);

module.exports = router;