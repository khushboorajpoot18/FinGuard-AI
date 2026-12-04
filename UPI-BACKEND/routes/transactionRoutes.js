const express = require("express");
const { body } = require("express-validator");
const {
  createTransaction,
  getTransactions,
  getTransactionById,
} = require("../controllers/transactionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  [
    body("customerId").notEmpty().withMessage("customerId is required"),
    body("amount").isFloat({ gt: 0 }).withMessage("amount must be a positive number"),
    body("merchant").notEmpty().withMessage("merchant is required"),
    body("location").notEmpty().withMessage("location is required"),
    body("device").notEmpty().withMessage("device is required"),
  ],
  createTransaction
);

router.get("/", protect, getTransactions);
router.get("/:id", protect, getTransactionById);

module.exports = router;
