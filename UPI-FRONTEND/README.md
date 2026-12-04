# FinGuard AI — Frontend

Enterprise-grade banking dashboard for the FinGuard AI fraud detection platform.
Built for fraud analysts and admins to monitor UPI transactions, investigate
flagged cases, and view fraud analytics — all backed by the FinGuard AI Node/Express API.

---

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- React Router DOM v7
- Axios
- Recharts (charts)
- Framer Motion (animations)
- React Icons
- Context API for auth, theme, and toast state (no Redux needed)

---

## Folder Structure

```
finguard-frontend/
├── src/
│   ├── api/                 # Axios calls, one file per backend resource
│   │   ├── axiosClient.js
│   │   ├── authApi.js
│   │   ├── transactionApi.js
│   │   ├── fraudApi.js
│   │   ├── dashboardApi.js
│   │   └── analyticsApi.js  # client-side aggregation (see note below)
│   ├── context/              # AuthContext, ThemeContext, ToastContext
│   ├── hooks/                 # useAuth, useTheme, useToast, useDebounce, useNotifications
│   ├── components/
│   │   ├── layout/            # Sidebar, MobileSidebar, Topbar, DashboardLayout
│   │   ├── common/             # Button, Card, Badge, Modal, Pagination, etc.
│   │   ├── charts/              # Recharts wrappers
│   │   ├── dashboard/            # Dashboard-only widgets
│   │   ├── transactions/          # Transactions page widgets
│   │   └── fraud/                  # Fraud case widgets
│   ├── pages/                # One file per route
│   ├── routes/                # AppRoutes.jsx, ProtectedRoute.jsx
│   ├── constants/             # riskLevels.js (colors/labels)
│   ├── utils/                  # formatters.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and point it at your backend:
   ```bash
   cp .env.example .env
   ```

3. Make sure the FinGuard AI backend is running (default `http://localhost:5000`).

4. Start the dev server:
   ```bash
   npm run dev
   ```

The app runs on `http://localhost:5173` by default.

---

## Pages

| Page                | Route                    | Description                                  |
|---------------------|----------------------------|-------------------------------------------------|
| Login               | `/login`                   | Login + register (admin/analyst)                |
| Dashboard            | `/`                        | Stats, risk distribution, trend, recent activity |
| Transactions          | `/transactions`             | Search, filter, paginate, view details modal     |
| Transaction Details    | `/transactions/:id`          | Full-page transaction view                       |
| Fraud Cases            | `/fraud-cases`               | Case list + investigation panel                   |
| Analytics                | `/analytics`                  | Charts: monthly trend, city, merchant, risk histogram |
| Notifications              | `/notifications`               | Derived alerts from open High/Critical cases      |
| Profile                       | `/profile`                      | Logged-in user's info                             |
| Settings                        | `/settings`                       | Theme toggle, notification preference, logout      |
| 404                                | `*`                                  | Not found page                                     |

---

## Important Integration Notes

The backend was built with these exact routes and was **not modified** to build
this frontend. Two small things were handled client-side as a result:

1. **Notifications** — there's no `/notifications` endpoint in the backend, so
   the Notifications page and the topbar bell icon are built from the existing
   `GET /api/fraud/cases?status=Open&riskLevel=High` (and `Critical`) calls.
   Read/unread state is kept in `localStorage` since there's no backend field
   for it.

2. **Analytics (city/merchant/risk histogram/monthly trend)** — the backend
   only exposes `summary`, `risk-distribution`, and `fraud-trend` (last 7 days).
   For the extra breakdowns required by the Analytics page, `analyticsApi.js`
   fetches a batch of transactions via the existing `GET /api/transactions`
   endpoint and aggregates them in the browser. If you later add dedicated
   backend analytics endpoints, swap the logic in that one file only.

3. A **"Simulate Transaction"** button was added to the Transactions page. It
   calls the existing `POST /api/transactions` endpoint with randomized sample
   data, since there's no real UPI feed to test against — useful for demos.

---

## Theming

Dark mode is the default. Toggle it from the topbar sun/moon icon or the
Settings page — the choice is saved in `localStorage` and applied via a `dark`
class on `<html>` (Tailwind v4's `@custom-variant dark` pattern).

---

## Authentication

JWT is stored in `localStorage` under `finguard_token`. Axios automatically
attaches it to every request, and a 401 response automatically logs the user
out and redirects to `/login`.
