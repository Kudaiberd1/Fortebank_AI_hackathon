# Fraud Sentinel – Offline Banking Fraud Simulator

Fully client-side React + Vite application that lets analysts simulate live bank transactions, flag wallets, and inspect model telemetry. All data (transactions, thresholds, wallet blocklist) persists in `localStorage`, so the experience works completely offline.

## Features

- **Live Transaction Tester** — enter wallet, amount, OS, and device; the simulated ML brain generates a fraud probability, compares against the adjustable threshold, and suggests trust/block actions.
- **Decision Workflow** — “Trust” or “Block” actions append to the on-device ledger. Blocking a wallet instantly seeds the local fraud database.
- **Recent Transactions** — last ten decisions rendered in a neon dark-table layout with per-transaction ML probability and analyst overrides.
- **Analytics Dashboard** — precision/recall/F1, confusion matrix, and cumulative metric charts powered by Recharts.
- **Threshold Slider** — tuning the global ML decision boundary immediately affects the tester experience.
- **Fraud Insights** — outcome pie, top-wallet bar chart, and blocklist table with last-seen stamps.
- **Offline Persistence** — implemented with Zustand `persist` middleware; ships with seeded demo transactions for instant visuals.

## Stack

- React 19 + TypeScript + Vite
- Zustand for global state & persistence
- Tailwind CSS for the neon-dark UI system
- Recharts for analytics visualizations

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Visit the printed URL (usually `http://localhost:5173`) to use the simulator.