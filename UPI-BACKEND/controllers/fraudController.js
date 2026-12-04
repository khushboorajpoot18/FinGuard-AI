const FraudCase = require("../models/FraudCase");
const BehaviourProfile = require("../models/BehaviourProfile");

// @desc   Get all fraud cases, with optional filters
// @route  GET /api/fraud/cases
const getCases = async (req, res, next) => {
  try {
    const { status, riskLevel, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (riskLevel) filter.riskLevel = riskLevel;

    const cases = await FraudCase.find(filter)
      .populate("transaction")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await FraudCase.countDocuments(filter);

    res.status(200).json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      cases,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get a single fraud case by its ID
// @route  GET /api/fraud/cases/:id
const getCaseById = async (req, res, next) => {
  try {
    const fraudCase = await FraudCase.findById(req.params.id)
      .populate("transaction")
      .populate("assignedTo", "name email")
      .populate("notes.addedBy", "name email");

    if (!fraudCase) {
      return res.status(404).json({ message: "Fraud case not found" });
    }

    res.status(200).json(fraudCase);
  } catch (error) {
    next(error);
  }
};

// @desc   Claim a fraud case (assign it to the logged-in analyst)
// @route  POST /api/fraud/cases/:id/claim
const claimCase = async (req, res, next) => {
  try {
    const fraudCase = await FraudCase.findById(req.params.id);

    if (!fraudCase) {
      return res.status(404).json({ message: "Fraud case not found" });
    }

    if (fraudCase.status === "Resolved") {
      return res.status(400).json({ message: "This case is already resolved" });
    }

    fraudCase.assignedTo = req.user._id;
    fraudCase.status = "In Progress";
    await fraudCase.save();

    res.status(200).json(fraudCase);
  } catch (error) {
    next(error);
  }
};

// @desc   Add an investigation note to a fraud case
// @route  POST /api/fraud/cases/:id/notes
const addNote = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Note text is required" });
    }

    const fraudCase = await FraudCase.findById(req.params.id);
    if (!fraudCase) {
      return res.status(404).json({ message: "Fraud case not found" });
    }

    fraudCase.notes.push({ text, addedBy: req.user._id });
    await fraudCase.save();

    res.status(200).json(fraudCase);
  } catch (error) {
    next(error);
  }
};

// @desc   Resolve a fraud case
// @route  PUT /api/fraud/cases/:id/resolve
const resolveCase = async (req, res, next) => {
  try {
    const { resolution } = req.body;
    const validResolutions = ["Confirmed Fraud", "False Positive", "Escalated"];

    if (!validResolutions.includes(resolution)) {
      return res.status(400).json({ message: "Invalid resolution value" });
    }

    const fraudCase = await FraudCase.findById(req.params.id);
    if (!fraudCase) {
      return res.status(404).json({ message: "Fraud case not found" });
    }

    fraudCase.status = "Resolved";
    fraudCase.resolution = resolution;
    fraudCase.resolvedAt = new Date();
    await fraudCase.save();

    // If the analyst marked this as a false positive, soften the customer's profile
    // slightly so one false alarm doesn't keep triggering future flags unfairly.
    if (resolution === "False Positive") {
      await BehaviourProfile.findOneAndUpdate(
        { customerId: fraudCase.customerId },
        { $set: { lastTransactionAt: new Date() } }
      );
    }

    res.status(200).json(fraudCase);
  } catch (error) {
    next(error);
  }
};

module.exports = { getCases, getCaseById, claimCase, addNote, resolveCase };
