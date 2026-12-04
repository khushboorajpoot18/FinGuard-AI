# 🛡️ FinGuard AI
### AI-Powered UPI Fraud Detection & Risk Analysis Platform

FinGuard AI is a full-stack fraud detection platform designed to analyze UPI transactions, identify suspicious transaction patterns, calculate risk scores, and assist fraud analysts in investigating potentially fraudulent activities.

Built using the MERN stack, the platform combines a rule-based risk detection engine, customer behaviour analysis, AI-powered fraud explanations, and automated fraud case management.

---

## 🚀 Key Features

### 1. Transaction Management
- Manually enter transaction details for analysis.
- Upload CSV files to process multiple transactions.
- Search and filter transactions.
- View transaction history and detailed transaction information.
- Simulate transactions for testing and demonstration.

### 2. Intelligent Fraud Detection
The backend analyzes transaction attributes and customer behaviour to identify suspicious activity.

Detection factors include:
- Unusually high transaction amounts.
- New or unrecognized devices.
- Unusual transaction locations.
- Midnight transactions.
- Multiple transactions within a short time window.
- High-risk merchant activity.

### 3. Risk Scoring & Classification

Every transaction receives a risk score between 0 and 100.

| Risk Score | Risk Level |
|---|---|
| 0–30 | Low |
| 31–60 | Medium |
| 61–85 | High |
| 86–100 | Critical |

### 4. AI-Powered Fraud Explanations
- Integrates with OpenRouter API.
- Generates natural-language explanations for suspicious transactions.
- Helps analysts understand the factors contributing to transaction risk.
- AI explains the calculated risk; the rule-based engine determines the risk score.

### 5. Automated Fraud Case Management
- Automatically creates fraud cases for High and Critical risk transactions.
- View and investigate flagged cases.
- Claim cases for investigation.
- Add investigation notes.
- Update case resolution status.

### 6. Dashboard & Analytics
- Transaction statistics.
- Risk distribution visualization.
- Fraud trend analysis.
- Merchant-wise fraud analysis.
- City-wise fraud analysis.
- Monthly transaction trends.
- Risk score histogram.
- Recent transaction activity.

### 7. Authentication & User Management
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected application routes.
- User profile management.

### 8. Additional Features
- Dark and light theme support.
- Notifications derived from open High and Critical fraud cases.
- Search, filtering, and pagination.
- Responsive dashboard interface.

---

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 6 |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM v7 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| AI Integration | OpenRouter API |
| Data Visualization | Recharts |
| HTTP Requests | Axios |
| Validation | Express Validator |
| Icons | React Icons |
| Animations | Framer Motion |

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   v
          REACT FRONTEND
                   |
          -------------------
          |        |        |
          v        v        v
       Manual    CSV     Simulation
       Input    Upload    Input
          |        |        |
          ---------|--------
                   |
                   v
             EXPRESS API
                   |
                   v
          TRANSACTION CONTROLLER
                   |
                   v
         CUSTOMER BEHAVIOUR PROFILE
                   |
                   v
          RULE-BASED RISK ENGINE
                   |
                   v
             RISK SCORE
                   |
                   v
          RISK CLASSIFICATION
                   |
          ---------------------
          |                   |
          v                   v
      LOW RISK           MEDIUM / ABOVE
                              |
                              v
                       OPENROUTER AI
                              |
                              v
                     FRAUD EXPLANATION
                              |
                              v
                   HIGH / CRITICAL RISK
                              |
                              v
                     CREATE FRAUD CASE
                              |
                              v
                       MONGODB
                              |
                              v
                    DASHBOARD & ANALYTICS
```

---

## 📂 Project Structure

```text
FinGuard-AI/
│
├── UPI-BACKEND/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── UPI-FRONTEND/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   │   ├── charts/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── fraud/
│   │   │   ├── layout/
│   │   │   └── transactions/
│   │   ├── constants/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/khushboorajpoot18/FinGuard-AI.git

cd FinGuard-AI
```

### 2. Backend Setup

```bash
cd UPI-BACKEND

npm install
```

Create a `.env` file inside the `UPI-BACKEND` directory.

Configure your MongoDB connection, JWT secret, OpenRouter credentials, and other environment variables according to the backend configuration and `.env.example` if available.

Start the backend:

```bash
npm run dev
```

The backend runs on port `5000` by default.

### 3. Frontend Setup

Open another terminal:

```bash
cd UPI-FRONTEND

npm install
```

Create a `.env` file using the provided `.env.example`:

```bash
cp .env.example .env
```

Configure the backend API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 📄 CSV Transaction Upload

FinGuard AI supports bulk transaction processing through CSV uploads.

### Supported CSV Format

```csv
customerId,amount,merchant,location,device,timestamp
CUST1001,2500,Grocery Mart,Bhopal,DEVICE1001,2026-12-04T10:30:00
CUST1002,75000,Crypto Exchange,Delhi,DEVICE2002,2026-12-04T23:45:00
CUST1003,1250,Electronics Store,Mumbai,DEVICE3003,2026-12-04T14:15:00
```

**Required columns:**
- customerId
- amount
- merchant
- location
- device

**Optional column:**
- timestamp

Each valid CSV row is submitted individually to the backend transaction API for risk analysis.

---

## 🔍 Fraud Detection Workflow

1. A transaction is submitted through manual entry, CSV upload, or the simulation interface.
2. The backend receives and validates transaction details.
3. The system retrieves or creates the customer's behaviour profile.
4. The risk engine evaluates transaction attributes and behavioural patterns.
5. A risk score is calculated.
6. The transaction is classified into Low, Medium, High, or Critical risk.
7. AI generates an explanation for applicable suspicious transactions.
8. High and Critical risk transactions trigger automatic fraud case creation.
9. Transaction and related records are stored in MongoDB.
10. The dashboard displays transaction and fraud analytics.

---

## 🔐 Security

- JWT-based authentication.
- Password hashing with bcrypt.
- Protected backend API routes.
- Environment variables for sensitive configuration.
- Frontend and backend environment files excluded from Git.

Never commit API keys, database credentials, JWT secrets, or other sensitive information.

---

## ⚠️ Project Scope & Limitations

FinGuard AI is a portfolio and academic fraud-detection prototype.

- It is not directly connected to NPCI, UPI payment rails, banks, or real payment-provider transaction feeds.
- Transactions are supplied through manual entry, CSV uploads, API requests, or simulation.
- The risk engine uses predefined rules and behavioural heuristics.
- Risk scores are not validated production-grade fraud predictions.
- AI-generated explanations assist analysts but do not independently determine fraud.

---

## 🔮 Future Enhancements

- Integration with authorized payment-provider transaction feeds.
- Real-time transaction stream processing.
- Machine-learning-based fraud classification.
- Model evaluation using Precision, Recall, F1-score, and False Positive Rate.
- Advanced anomaly detection.
- Improved fraud investigation and case management workflows.
- Production-grade monitoring and scalability.

---

## 👩‍💻 Author

**Khushboo Rajpoot**

GitHub: [@khushboorajpoot18](https://github.com/khushboorajpoot18)

Project Repository: [FinGuard AI](https://github.com/khushboorajpoot18/FinGuard-AI)

---

⭐ If you find this project interesting, consider giving the repository a star!

**FinGuard AI — Making Digital Transactions Safer Through Intelligent Risk Analysis.**