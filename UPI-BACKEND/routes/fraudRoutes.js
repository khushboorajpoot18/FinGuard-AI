const express = require("express");
const {
  getCases,
  getCaseById,
  claimCase,
  addNote,
  resolveCase,
} = require("../controllers/fraudController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/cases", protect, getCases);
router.get("/cases/:id", protect, getCaseById);
router.post("/cases/:id/claim", protect, claimCase);
router.post("/cases/:id/notes", protect, addNote);
router.put("/cases/:id/resolve", protect, resolveCase);

module.exports = router;
