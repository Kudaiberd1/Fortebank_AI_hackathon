import type { TransactionLog } from "../types";

const now = Date.now()

const minutesAgo = (mins: number) => new Date(now - mins * 60 * 1000).toISOString()

export const demoTransactions: TransactionLog[] = [
  {
    id: 'seed-1',
    wallet: '0xDEADBEEF001',
    amount: 1250,
    mlProbability: 0.86,
    recommendation: 'block',
    userDecision: 'block',
    timestamp: minutesAgo(55),
  },
  {
    id: 'seed-2',
    wallet: '0xTRUST99902',
    amount: 480,
    mlProbability: 0.32,
    recommendation: 'trust',
    userDecision: 'trust',
    timestamp: minutesAgo(47),
  },
  {
    id: 'seed-3',
    wallet: '0xFLAGGED77',
    amount: 780,
    mlProbability: 0.74,
    recommendation: 'block',
    userDecision: 'block',
    timestamp: minutesAgo(36),
  },
  {
    id: 'seed-4',
    wallet: '0xGROWTH003',
    amount: 220,
    mlProbability: 0.41,
    recommendation: 'trust',
    userDecision: 'trust',
    timestamp: minutesAgo(15),
  },
]

export const demoFraudWallets = demoTransactions
  .filter((tx) => tx.userDecision === 'block')
  .map((tx) => tx.wallet)

