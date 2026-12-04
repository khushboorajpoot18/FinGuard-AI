const Transaction = require("../models/Transaction");
const FraudCase = require("../models/FraudCase");
const BehaviourProfile = require("../models/BehaviourProfile");
const { processTransaction } = require("./transactionController");
const { generateDemoTransactions } = require("../utils/demoDataGenerator");

const MAX_AI_EXPLANATIONS_PER_BATCH = 10;

// @desc   Generate ~100 realistic demo transactions and run each one through
//         the real fraud detection pipeline (same code path as POST /api/transactions).
//         To avoid OpenRouter rate limits, only High/Critical transactions can use
//         a real AI explanation, and at most MAX_AI_EXPLANATIONS_PER_BATCH of them -
//         the rest get a fallback explanation built from the fraud reasons instead.
// @route  POST /api/demo/generate
const generateDemoData = async (req, res, next) => {
  try {
    const draftTransactions = generateDemoTransactions(100);

    // Shared across every processTransaction() call in this batch so the cap
    // applies to the whole run, not per-transaction.
    const aiUsage = { used: 0, limit: MAX_AI_EXPLANATIONS_PER_BATCH };

    let flaggedCount = 0;
    let casesCreatedCount = 0;
    let failedCount = 0;

    // Processed one at a time (not in parallel) so behaviour profiles and the
    // velocity check build up correctly as each transaction "happens" in order.
    for (const draft of draftTransactions) {
      try {
        const transaction = await processTransaction(draft, aiUsage);
        if (transaction.status === "Flagged") flaggedCount += 1;
        if (transaction.riskScore >= 61) casesCreatedCount += 1;
      } catch (error) {
        // Don't let one bad transaction (e.g. a slow/failed AI call) stop the whole batch
        failedCount += 1;
        console.error("Demo transaction failed:", error.message);
      }
    }

    res.status(201).json({
      message: "Demo data generated successfully",
      requested: draftTransactions.length,
      created: draftTransactions.length - failedCount,
      flagged: flaggedCount,
      casesCreated: casesCreatedCount,
      failed: failedCount,
      aiExplanationsGenerated: aiUsage.used,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Remove all demo data (transactions, fraud cases, behaviour profiles).
//         User accounts are never touched.
// @route  DELETE /api/demo/reset
const resetDemoData = async (req, res, next) => {
  try {
    const [transactionsResult, casesResult, profilesResult] = await Promise.all([
      Transaction.deleteMany({}),
      FraudCase.deleteMany({}),
      BehaviourProfile.deleteMany({}),
    ]);

    res.status(200).json({
      message: "Demo data reset successfully",
      transactionsDeleted: transactionsResult.deletedCount,
      casesDeleted: casesResult.deletedCount,
      profilesDeleted: profilesResult.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { generateDemoData, resetDemoData };