const BehaviourProfile = require("../models/BehaviourProfile");

// Maximum number of merchants/locations/devices to remember per customer
const MAX_LIST_SIZE = 10;

// Returns the customer's behaviour profile, creating a blank one if it doesn't exist yet
const getOrCreateProfile = async (customerId) => {
  let profile = await BehaviourProfile.findOne({ customerId });

  if (!profile) {
    profile = await BehaviourProfile.create({ customerId });
  }

  return profile;
};

// Adds a value to a list only if it's not already there, and keeps the list short
const addUnique = (list, value) => {
  if (!list.includes(value)) {
    list.push(value);
  }
  if (list.length > MAX_LIST_SIZE) {
    list.shift(); // remove the oldest entry
  }
  return list;
};

// Updates the customer's behaviour profile after a transaction has been analyzed
const updateProfile = async (customerId, transaction) => {
  const profile = await getOrCreateProfile(customerId);

  // Running average: new average = old average adjusted by the new transaction
  const newCount = profile.transactionCount + 1;
  const newAvgAmount =
    (profile.avgAmount * profile.transactionCount + transaction.amount) / newCount;

  profile.avgAmount = newAvgAmount;
  profile.transactionCount = newCount;
  profile.frequentMerchants = addUnique(profile.frequentMerchants, transaction.merchant);
  profile.frequentLocations = addUnique(profile.frequentLocations, transaction.location);
  profile.commonDevices = addUnique(profile.commonDevices, transaction.device);
  profile.lastTransactionAt = transaction.timestamp || new Date();

  await profile.save();
  return profile;
};

module.exports = { getOrCreateProfile, updateProfile };
