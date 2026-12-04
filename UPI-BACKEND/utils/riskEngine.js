// List of merchants considered high-risk (in a real system this would come from
// a database table managed by admins, but a simple list is enough for now)
const HIGH_RISK_MERCHANTS = [
  "crypto exchange",
  "unknown wallet",
  "offshore betting",
  "quick loan app",
];

// Flat amount considered high risk when the customer has no transaction history yet
const DEFAULT_HIGH_AMOUNT = 50000;

// Checks if the transaction happened between midnight and 5 AM
const isMidnightTransaction = (timestamp) => {
  const hour = new Date(timestamp).getHours();
  return hour >= 0 && hour < 5;
};

// Main fraud scoring function.
// profile        -> the customer's BehaviourProfile document
// recentCount    -> how many transactions this customer made in the last 10 minutes
const calculateRiskScore = (transaction, profile, recentCount) => {
  let riskScore = 0;
  const reasons = [];

  const hasHistory = profile.transactionCount > 0;

  // 1. High amount check
  const amountLimit = hasHistory ? profile.avgAmount * 5 : DEFAULT_HIGH_AMOUNT;
  if (transaction.amount > amountLimit) {
    riskScore += 25;
    reasons.push("Unusually high transaction amount compared to normal spending");
  }

  // 2. New device check
  if (hasHistory && !profile.commonDevices.includes(transaction.device)) {
    riskScore += 15;
    reasons.push("Transaction made from a new or unrecognized device");
  }

  // 3. New location check
  if (hasHistory && !profile.frequentLocations.includes(transaction.location)) {
    riskScore += 15;
    reasons.push("Transaction made from a new or unusual location");
  }

  // 4. Midnight transaction check
  if (isMidnightTransaction(transaction.timestamp)) {
    riskScore += 10;
    reasons.push("Transaction occurred at an unusual time (midnight - 5 AM)");
  }

  // 5. Too many transactions in a short time (velocity check)
  if (recentCount >= 3) {
    riskScore += 20;
    reasons.push("Multiple transactions detected within a short time window");
  }

  // 6. High-risk merchant check
  const merchantName = transaction.merchant.toLowerCase();
  if (HIGH_RISK_MERCHANTS.some((name) => merchantName.includes(name))) {
    riskScore += 30;
    reasons.push("Transaction involves a merchant flagged as high-risk");
  }

  // Cap the score at 100
  if (riskScore > 100) riskScore = 100;

  // Decide the risk level bucket
  let riskLevel = "Low";
  if (riskScore >= 86) riskLevel = "Critical";
  else if (riskScore >= 61) riskLevel = "High";
  else if (riskScore >= 31) riskLevel = "Medium";

  return { riskScore, riskLevel, reasons };
};

module.exports = { calculateRiskScore };
