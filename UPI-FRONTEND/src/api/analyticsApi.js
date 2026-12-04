import { getTransactions } from "./transactionApi";

// The backend does not expose dedicated analytics endpoints, so we pull a
// larger batch of transactions once and compute the breakdowns on the client.
// This keeps the backend API surface exactly as it was built.
const ANALYTICS_SAMPLE_SIZE = 500;

export const getAnalyticsBreakdown = async () => {
  const { transactions } = await getTransactions({ page: 1, limit: ANALYTICS_SAMPLE_SIZE });

  const flagged = transactions.filter((t) => t.status === "Flagged");

  // Fraud by city (location field)
  const cityMap = {};
  flagged.forEach((t) => {
    cityMap[t.location] = (cityMap[t.location] || 0) + 1;
  });
  const fraudByCity = Object.entries(cityMap)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  // Fraud by merchant
  const merchantMap = {};
  flagged.forEach((t) => {
    merchantMap[t.merchant] = (merchantMap[t.merchant] || 0) + 1;
  });
  const fraudByMerchant = Object.entries(merchantMap)
    .map(([merchant, count]) => ({ merchant, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  // Risk score histogram (buckets of 20)
  const buckets = [
    { range: "0-20", min: 0, max: 20, count: 0 },
    { range: "21-40", min: 21, max: 40, count: 0 },
    { range: "41-60", min: 41, max: 60, count: 0 },
    { range: "61-80", min: 61, max: 80, count: 0 },
    { range: "81-100", min: 81, max: 100, count: 0 },
  ];
  transactions.forEach((t) => {
    const bucket = buckets.find((b) => t.riskScore >= b.min && t.riskScore <= b.max);
    if (bucket) bucket.count += 1;
  });

  // Monthly trend (count of flagged transactions per month)
  const monthMap = {};
  flagged.forEach((t) => {
    const date = new Date(t.timestamp);
    const key = date.toLocaleString("en-US", { month: "short", year: "numeric" });
    monthMap[key] = (monthMap[key] || 0) + 1;
  });
  const monthlyTrend = Object.entries(monthMap).map(([month, count]) => ({ month, count }));

  return {
    fraudByCity,
    fraudByMerchant,
    riskScoreHistogram: buckets,
    monthlyTrend,
    sampleSize: transactions.length,
  };
};
