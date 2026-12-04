const mongoose = require("mongoose");

const behaviourProfileSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: true,
      unique: true,
    },
    avgAmount: {
      type: Number,
      default: 0,
    },
    transactionCount: {
      type: Number,
      default: 0,
    },
    frequentMerchants: {
      type: [String],
      default: [],
    },
    frequentLocations: {
      type: [String],
      default: [],
    },
    commonDevices: {
      type: [String],
      default: [],
    },
    lastTransactionAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BehaviourProfile", behaviourProfileSchema);
