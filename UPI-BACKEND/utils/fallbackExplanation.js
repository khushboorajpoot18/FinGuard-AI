// Builds a short, human-readable explanation from the fraud engine's own
// reasons, without calling the OpenRouter AI. Used when we want to skip the
// AI call (e.g. bulk demo data generation) but still want every flagged
// transaction to have some explanation text for analysts to read.
const buildFallbackExplanation = (reasons, riskScore, riskLevel) => {
  if (!reasons || reasons.length === 0) {
    return `This transaction was flagged ${riskLevel} risk with a score of ${riskScore}/100.`;
  }

  return `This transaction was flagged ${riskLevel} risk (score ${riskScore}/100). Reasons: ${reasons.join("; ")}.`;
};

module.exports = { buildFallbackExplanation };
