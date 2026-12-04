# FinGuard AI — Backend

Intelligent UPI Fraud Detection & Risk Analysis Platform — backend only.

An internal banking tool that analyzes UPI transactions in real time, scores them
for fraud risk, explains *why* a transaction looks suspicious in plain English
(using an LLM via OpenRouter), and creates investigation cases for fraud analysts.

> **Note on data:** This is a portfolio/college project. There is no real UPI/NPCI
> access, so transactions are submitted through the API as if they came from a
> live feed (you can write a small script to simulate a stream of transactions).
> No real financial data is used anywhere in this project.

---

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication + bcrypt password hashing
- Express Validator for input validation
- Helmet, CORS, Morgan for security/logging
- OpenRouter API (LLaMA model) for AI-generated fraud explanations

---

## Project Structure

```
finguard-backend/
├── config/
│   ├── db.js              # MongoDB connection
│   └── openrouter.js      # AI explanation generator (OpenRouter)
├── controllers/
│   ├── authController.js
│   ├── transactionController.js
│   ├── fraudController.js
│   └── dashboardController.js
├── middleware/
│   ├── authMiddleware.js  # JWT protect + role-based authorize
│   └── errorMiddleware.js
├── models/
│   ├── User.js
│   ├── Transaction.js
│   ├── FraudCase.js
│   └── BehaviourProfile.js
├── routes/
│   ├── authRoutes.js
│   ├── transactionRoutes.js
│   ├── fraudRoutes.js
│   └── dashboardRoutes.js
├── utils/
│   ├── riskEngine.js          # Rule-based fraud scoring
│   ├── behaviourAnalyzer.js   # Customer behaviour profile updates
│   └── generateTransactionId.js
├── app.js
├── server.js
├── .env.example
└── package.json
```

---

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. Start MongoDB (Atlas connection string in `MONGO_URI`).

4. Run the server:
   ```bash
   npm run dev
   ```

The server starts on `http://localhost:5000` by default.

---

## How Fraud Detection Works

1. A transaction is submitted to `POST /api/transactions`.
2. The system loads the customer's **behaviour profile** (average amount,
   known devices, known locations).
3. `riskEngine.js` checks the transaction against simple rules:
   - Unusually high amount
   - New/unrecognized device
   - New/unusual location
   - Midnight transaction (12 AM – 5 AM)
   - Too many transactions in a short time (velocity check)
   - High-risk merchant
4. Each triggered rule adds points to a **risk score (0–100)**, which maps to a
   risk level: `Low` (0–30), `Medium` (31–60), `High` (61–85), `Critical` (86–100).
5. If the score is Medium or above, an **AI explanation** is generated using
   OpenRouter — the AI only explains the already-computed reasons, it never
   decides fraud/not-fraud on its own.
6. If the score is High or Critical, a **Fraud Case** is automatically created
   for analysts to investigate.
7. The customer's behaviour profile is updated with this transaction so future
   checks stay accurate.

---

## API Endpoints

### Auth
| Method | Endpoint            | Description                  |
|--------|----------------------|-------------------------------|
| POST   | /api/auth/register   | Register a new user           |
| POST   | /api/auth/login      | Login and receive a JWT       |
| GET    | /api/auth/me         | Get logged-in user's profile  |

### Transactions
| Method | Endpoint                  | Description                              |
|--------|----------------------------|-------------------------------------------|
| POST   | /api/transactions          | Submit a transaction for fraud analysis   |
| GET    | /api/transactions          | List transactions (filter by riskLevel, customerId) |
| GET    | /api/transactions/:id      | Get one transaction                       |

### Fraud Cases
| Method | Endpoint                          | Description                    |
|--------|-------------------------------------|----------------------------------|
| GET    | /api/fraud/cases                   | List fraud cases (filter by status, riskLevel) |
| GET    | /api/fraud/cases/:id               | Get one fraud case               |
| POST   | /api/fraud/cases/:id/claim         | Assign the case to yourself      |
| POST   | /api/fraud/cases/:id/notes         | Add an investigation note        |
| PUT    | /api/fraud/cases/:id/resolve       | Resolve the case                 |

### Dashboard
| Method | Endpoint                          | Description                     |
|--------|-------------------------------------|-----------------------------------|
| GET    | /api/dashboard/summary             | Overall transaction/case counts   |
| GET    | /api/dashboard/risk-distribution   | Count of transactions per risk level |
| GET    | /api/dashboard/fraud-trend         | Daily flagged transaction count (last 7 days) |

All routes except `/api/auth/register` and `/api/auth/login` require a
`Authorization: Bearer <token>` header.

---

## Example Request

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "CUST1001",
    "amount": 45000,
    "merchant": "Electronics Store",
    "location": "Mumbai",
    "device": "iPhone-13-XYZ"
  }'
```

---

## Next Steps

This backend is ready to be connected to a frontend dashboard (React) for
Admins and Fraud Analysts. Recommended next phase: build the transaction
simulator script and the Analyst dashboard UI.
