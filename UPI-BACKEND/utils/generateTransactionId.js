// Generates a unique, readable transaction ID like TXN-1720598421345-482
const generateTransactionId = () => {
  const timestamp = Date.now();
  const randomPart = Math.floor(100 + Math.random() * 900); // 3 digit random number
  return `TXN-${timestamp}-${randomPart}`;
};

module.exports = generateTransactionId;
