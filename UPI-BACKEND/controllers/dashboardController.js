const Transaction = require("../models/Transaction");
const FraudCase = require("../models/FraudCase");

// @desc   Get overall summary numbers for the dashboard
// @route  GET /api/dashboard/summary
const getSummary = async (req, res, next) => {
  try {
    const totalTransactions = await Transaction.countDocuments();
    const flaggedTransactions = await Transaction.countDocuments({ status: "Flagged" });
    const openCases = await FraudCase.countDocuments({ status: "Open" });
    const resolvedCases = await FraudCase.countDocuments({ status: "Resolved" });

    const fraudRate =
      totalTransactions > 0 ? ((flaggedTransactions / totalTransactions) * 100).toFixed(2) : "0.00";

    res.status(200).json({
      totalTransactions,
      flaggedTransactions,
      openCases,
      resolvedCases,
      fraudRate: `${fraudRate}%`,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get how many transactions fall into each risk level
// @route  GET /api/dashboard/risk-distribution
const getRiskDistribution = async (req, res, next) => {
  try {
    const distribution = await Transaction.aggregate([
      { $group: { _id: "$riskLevel", count: { $sum: 1 } } },
    ]);

    // Turn the aggregation result into a simple, predictable object
    const result = { Low: 0, Medium: 0, High: 0, Critical: 0 };
    distribution.forEach((item) => {
      result[item._id] = item.count;
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

// @desc   Get the number of flagged transactions per day for the last 7 days
// @route  GET /api/dashboard/fraud-trend
const getFraudTrend = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const trend = await Transaction.aggregate([
      { $match: { status: "Flagged", createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json(trend);
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getRiskDistribution, getFraudTrend };
