const express = require("express");
const { generateDemoData, resetDemoData } = require("../controllers/demoController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Any logged-in analyst or admin can generate demo data to explore the platform
router.post("/generate", protect, generateDemoData);

// Resetting wipes data for everyone, so this is restricted to admins
router.delete("/reset", protect, resetDemoData);

module.exports = router;
