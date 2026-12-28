# Spendwise — Expense Tracker
Full-stack MERN personal expense tracker with React, Redux Toolkit, Express, MongoDB and JWT cookie authentication.

## Features
- Registration, login, protected session and logout
- User-owned expenses with create, update, delete and paid/pending status
- Monthly spending overview, category chart, searchable/filterable transactions and CSV export
- Responsive interface and validation

## Local setup
From the repository root:
```sh
cd expensetracker
npm ci
npm ci --prefix frontend/my-project
cp .env.example .env
npm run dev
```
Use a standalone MongoDB database and replace the example SECRET_KEY with a fresh random secret (at least 32 characters). The frontend is at http://localhost:5173 and proxies /api to port 8000.

```sh
npm test
npm run build
```

## Vercel
Use a separate Vercel project with Root Directory `expensetracker`. The vercel.json installs and builds the frontend and hosts the same-origin API function. Add `SECRET_KEY` and either `MONGO_URI` or the MongoDB Atlas Marketplace's automatically injected `MONGODB_URI` privately before deploying. The Marketplace connection defaults to the dedicated `expense_tracker` database (override through `MONGODB_DB` only if required). Use a dedicated database and database user; do not reuse another project's credentials.

The original repository committed a .env file, so rotate exposed credentials and remove it from the repository. Removing it from a branch does not erase prior history; review history remediation with the repository owner. Never add .env or node_modules to Git.
