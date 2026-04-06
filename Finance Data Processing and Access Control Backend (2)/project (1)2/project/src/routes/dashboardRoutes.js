const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { getSummary } = require("../controllers/dashboardController");

// Get dashboard summary
router.get("/summary", auth, getSummary);

module.exports = router;