const { validationResult } = require("express-validator");
const Transaction = require("../models/Transaction");
const FraudCase = require("../models/FraudCase");
const generateTransactionId = require("../utils/generateTransactionId");
const { calculateRiskScore } = require("../utils/riskEngine");
const { getOrCreateProfile, updateProfile } = require("../utils/behaviourAnalyzer");
const { getFraudExplanation } = require("../config/openrouter");
const { buildFallbackExplanation } = require("../utils/fallbackExplanation");

const VELOCITY_WINDOW_MINUTES = 10;
const VELOCITY_WINDOW_MS = VELOCITY_WINDOW_MINUTES * 60 * 1000;

// Runs a single transaction through the full fraud detection pipeline:
// behaviour lookup -> velocity check -> risk scoring -> AI explanation ->
// save -> auto fraud case -> profile update. Used by both the POST /api/transactions
// route and the demo data generator, so there is only ever one place this logic lives.
//
// `aiUsage` is optional and only ever passed by the demo generator. When it's
// omitted (the normal /api/transactions flow), behavior is 100% unchanged:
// every Medium+ risk transaction calls OpenRouter, exactly like before.
// When `aiUsage` IS passed, it's a shared counter ({ used, limit }) that caps
// how many OpenRouter calls the whole batch is allowed to make, and only
// High/Critical transactions are eligible to use one of those calls.
const processTransaction = async (
  { customerId, amount, merchant, location, device, timestamp },
  aiUsage = null
) => {
  const transactionTime = timestamp ? new Date(timestamp) : new Date();

  // Step 1: get the customer's existing behaviour profile
  const profile = await getOrCreateProfile(customerId);

  // Step 2: count how many transactions this customer made recently (velocity check)
  const recentCount = await Transaction.countDocuments({
    customerId,
    timestamp: { $gte: new Date(transactionTime.getTime() - VELOCITY_WINDOW_MS) },
  });

  // Step 3: run the fraud detection engine
  const draftTransaction = { amount, merchant, location, device, timestamp: transactionTime };
  const { riskScore, riskLevel, reasons } = calculateRiskScore(draftTransaction, profile, recentCount);

  // Step 4: generate an explanation only if the transaction looks at least Medium risk
  let aiExplanation = "";
  const isFlaggedForExplanation = riskScore >= 31;

  if (isFlaggedForExplanation) {
    const isDemoBatch = aiUsage !== null;
    const isHighOrCritical = riskLevel === "High" || riskLevel === "Critical";

    // Real /api/transactions calls (aiUsage is null) keep the exact original
    // behavior: always call OpenRouter for Medium+ risk. Demo batches only
    // call OpenRouter for High/Critical risk, and only while budget remains.
    const canCallOpenRouter = isDemoBatch ? isHighOrCritical && aiUsage.used < aiUsage.limit : true;

    if (canCallOpenRouter) {
      aiExplanation = await getFraudExplanation({ ...draftTransaction, riskScore }, reasons);
      if (isDemoBatch) aiUsage.used += 1;
    } else {
      aiExplanation = buildFallbackExplanation(reasons, riskScore, riskLevel);
    }
  }

  // Step 5: save the transaction with its computed risk data
  const transaction = await Transaction.create({
    transactionId: generateTransactionId(),
    customerId,
    amount,
    merchant,
    location,
    device,
    timestamp: transactionTime,
    riskScore,
    riskLevel,
    fraudReasons: reasons,
    aiExplanation,
    status: riskScore >= 61 ? "Flagged" : "Normal",
  });

  // Step 6: auto-create a fraud case for High/Critical risk transactions
  if (riskScore >= 61) {
    await FraudCase.create({
      transaction: transaction._id,
      customerId,
      riskScore,
      riskLevel,
      reasons,
      aiExplanation,
    });
  }

  // Step 7: update the customer's behaviour profile with this new transaction
  await updateProfile(customerId, transaction);

  return transaction;
};

// @desc   Ingest and analyze a new transaction (this is the core fraud detection flow)
// @route  POST /api/transactions
const createTransaction = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const transaction = await processTransaction(req.body);

    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// @desc   Get all transactions, with optional filters
// @route  GET /api/transactions
const getTransactions = async (req, res, next) => {
  try {
    const { riskLevel, customerId, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (riskLevel) filter.riskLevel = riskLevel;
    if (customerId) filter.customerId = customerId;

    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Transaction.countDocuments(filter);

    res.status(200).json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      transactions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get a single transaction by its ID
// @route  GET /api/transactions/:id
const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

module.exports = { createTransaction, getTransactions, getTransactionById, processTransaction };
