const express = require("express");
const {
  getSummary,
  getRiskDistribution,
  getFraudTrend,
} = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/summary", protect, getSummary);
router.get("/risk-distribution", protect, getRiskDistribution);
router.get("/fraud-trend", protect, authorize("admin", "analyst"), getFraudTrend);

module.exports = router;
