const axios = require("axios");

// This function asks the OpenRouter AI to explain why a transaction looks suspicious.
// It only uses the facts we give it (reasons + transaction details) so it never
// invents a new reason on its own.
const getFraudExplanation = async (transaction, reasons) => {
  const prompt = `
You are a fraud analysis assistant for a bank. Explain in simple English why the
following UPI transaction was flagged as suspicious. Use ONLY the facts given below.
Keep the explanation short (2-4 sentences) and easy for a fraud analyst to read.

Transaction Amount: Rs. ${transaction.amount}
Merchant: ${transaction.merchant}
Location: ${transaction.location}
Device: ${transaction.device}
Time: ${transaction.timestamp}
Risk Score: ${transaction.riskScore}/100

Flagged Reasons: ${reasons.join(", ")}

Write the explanation now:
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
           "HTTP-Referer": "http://localhost:5000",
  "X-Title": "FinGuard AI",
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error("OpenRouter AI Error:", error.message);
    return "AI explanation is currently unavailable. Please review the flagged reasons manually.";
  }
};

module.exports = { getFraudExplanation };
