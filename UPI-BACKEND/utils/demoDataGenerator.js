// Generates realistic sample UPI transactions for demo purposes.
// This file only builds plain draft transaction objects — it does NOT
// score, save, or analyze anything. That work stays entirely inside
// transactionController's processTransaction(), so there's no duplicated
// fraud-detection logic anywhere.

const NORMAL_MERCHANTS = [
  "Amazon",
  "Flipkart",
  "Swiggy",
  "Zomato",
  "Reliance Smart",
  "DMart",
  "Apollo Pharmacy",
  "Petrol Pump",
  "Electricity Bill",
  "Netflix",
  "BookMyShow",
  "IRCTC",
];

// Overlaps with the HIGH_RISK_MERCHANTS list in utils/riskEngine.js so these
// naturally trigger the "high-risk merchant" rule without us hardcoding a score.
const SUSPICIOUS_MERCHANTS = ["Crypto Exchange", "Unknown Wallet", "Offshore Betting", "Quick Loan App"];

const LOCATIONS = [
  "Delhi",
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Bangalore",
  "Indore",
  "Bhopal",
  "Jaipur",
  "Lucknow",
  "Chennai",
];

const DEVICE_BRANDS = [
  "Samsung Galaxy",
  "OnePlus",
  "iPhone",
  "Redmi",
  "Vivo",
  "Oppo",
  "Motorola",
  "Nothing Phone",
];

const CUSTOMER_COUNT = 20;
const TRANSACTION_COUNT = 100;
const SUSPICIOUS_RATIO = 0.25; // ~25% suspicious, within the 20-30% target range
const DAYS_OF_HISTORY = 30;

const randomItem = (list) => list[Math.floor(Math.random() * list.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Builds a pool of customers, each with a "home" location and device so that
// normal transactions look consistent and suspicious ones stand out as new/different.
const buildCustomerPool = () => {
  const customers = [];
  for (let i = 0; i < CUSTOMER_COUNT; i++) {
    customers.push({
      customerId: `CUST${2000 + i}`,
      homeLocation: randomItem(LOCATIONS),
      homeDevice: `${randomItem(DEVICE_BRANDS)}-${randomInt(1000, 9999)}`,
      avgAmount: randomInt(300, 6000),
    });
  }
  return customers;
};

// Picks a random timestamp within the last DAYS_OF_HISTORY, biased toward
// normal daytime hours (8 AM - 10 PM) unless forceMidnight is true.
const randomTimestamp = (forceMidnight = false) => {
  const daysAgo = randomInt(0, DAYS_OF_HISTORY);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  const hour = forceMidnight ? randomInt(0, 4) : randomInt(8, 22);
  date.setHours(hour, randomInt(0, 59), randomInt(0, 59), 0);

  return date;
};

// Builds one normal-looking transaction for a given customer
const buildNormalTransaction = (customer) => ({
  customerId: customer.customerId,
  amount: Math.round(customer.avgAmount * (0.6 + Math.random() * 0.8)),
  merchant: randomItem(NORMAL_MERCHANTS),
  location: customer.homeLocation,
  device: customer.homeDevice,
  timestamp: randomTimestamp(false),
});

// Builds one suspicious transaction by randomly applying one or more of the
// fraud engine's trigger conditions (high amount, new device, new location,
// midnight timing, blacklisted merchant). The risk engine decides the actual
// score - we only shape the raw data here.
const buildSuspiciousTransaction = (customer) => {
  const triggers = ["highAmount", "newDevice", "newLocation", "midnight", "blacklistedMerchant"];
  const activeTriggers = triggers.filter(() => Math.random() < 0.45);
  if (activeTriggers.length === 0) activeTriggers.push(randomItem(triggers));

  const isBlacklisted = activeTriggers.includes("blacklistedMerchant");

  return {
    customerId: customer.customerId,
    amount: activeTriggers.includes("highAmount")
      ? Math.round(customer.avgAmount * randomInt(6, 20))
      : Math.round(customer.avgAmount * (0.6 + Math.random() * 0.8)),
    merchant: isBlacklisted ? randomItem(SUSPICIOUS_MERCHANTS) : randomItem(NORMAL_MERCHANTS),
    location: activeTriggers.includes("newLocation")
      ? randomItem(LOCATIONS.filter((l) => l !== customer.homeLocation))
      : customer.homeLocation,
    device: activeTriggers.includes("newDevice")
      ? `${randomItem(DEVICE_BRANDS)}-${randomInt(1000, 9999)}`
      : customer.homeDevice,
    timestamp: randomTimestamp(activeTriggers.includes("midnight")),
  };
};

// Generates the full batch of demo transactions, sorted oldest-to-newest so
// that when they're processed in order, behaviour profiles and the velocity
// (rapid transaction) check build up naturally and realistically.
const generateDemoTransactions = (count = TRANSACTION_COUNT) => {
  const customers = buildCustomerPool();
  const BURST_CLUSTERS = 4;
  const BURST_SIZE = 3;
  const burstTransactionCount = BURST_CLUSTERS * BURST_SIZE;
  const mainTransactionCount = Math.max(count - burstTransactionCount, 0);
  const suspiciousCount = Math.round(mainTransactionCount * SUSPICIOUS_RATIO);
  const transactions = [];

  for (let i = 0; i < mainTransactionCount; i++) {
    const customer = randomItem(customers);
    const isSuspicious = i < suspiciousCount;
    transactions.push(
      isSuspicious ? buildSuspiciousTransaction(customer) : buildNormalTransaction(customer)
    );
  }

  // Cluster a few transactions close together in time for the same customer,
  // so the "multiple transactions in a short window" velocity rule gets a
  // realistic chance to trigger too. These count toward the total requested.
  for (let i = 0; i < BURST_CLUSTERS; i++) {
    const customer = randomItem(customers);
    const baseTime = randomTimestamp(false);
    for (let j = 0; j < BURST_SIZE; j++) {
      const burstTime = new Date(baseTime.getTime() + j * 90 * 1000); // 90 seconds apart
      transactions.push({
        customerId: customer.customerId,
        amount: Math.round(customer.avgAmount * (0.8 + Math.random() * 0.6)),
        merchant: randomItem(NORMAL_MERCHANTS),
        location: customer.homeLocation,
        device: customer.homeDevice,
        timestamp: burstTime,
      });
    }
  }

  // Sort everything chronologically - this is what makes profiles/velocity accurate
  // when each transaction is processed in order.
  transactions.sort((a, b) => a.timestamp - b.timestamp);

  return transactions;
};

module.exports = { generateDemoTransactions };
