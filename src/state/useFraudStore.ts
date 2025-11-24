import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

import { demoFraudWallets, demoTransactions } from '../data/demoData'
import type { Decision, Recommendation, TransactionLog } from '../types'

interface FraudStoreState {
  threshold: number
  fraudWallets: string[]
  transactions: TransactionLog[]
  setThreshold: (value: number) => void
  hasFraudFlag: (wallet: string) => boolean
  addWalletToFraudDb: (wallet: string) => void
  addTransaction: (payload: {
    wallet: string
    amount: number
    mlProbability: number
    recommendation: Recommendation
    userDecision: Decision
  }) => TransactionLog
}

const MAX_TRANSACTIONS = 200

const generateId = () => `tx-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36)}`

const seedTransactions = [...demoTransactions].sort((a, b) => b.timestamp.localeCompare(a.timestamp))

const initialState = {
  threshold: 0.7,
  fraudWallets: Array.from(new Set(demoFraudWallets)),
  transactions: seedTransactions,
}

const storage =
  typeof window !== 'undefined' ? createJSONStorage(() => localStorage) : undefined

export const useFraudStore = create<FraudStoreState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setThreshold: (value) =>
        set(() => ({
          threshold: Number(value.toFixed(2)),
        })),
      hasFraudFlag: (wallet) => {
        const normalized = wallet.trim().toLowerCase()
        return get().fraudWallets.some((addr) => addr.toLowerCase() === normalized)
      },
      addWalletToFraudDb: (wallet) =>
        set((state) => {
          const exists = state.fraudWallets.some(
            (entry) => entry.toLowerCase() === wallet.trim().toLowerCase(),
          )
          return exists ? state : { fraudWallets: [...state.fraudWallets, wallet.trim()] }
        }),
      addTransaction: ({ wallet, amount, mlProbability, recommendation, userDecision }) => {
        const transaction: TransactionLog = {
          id: generateId(),
          wallet: wallet.trim(),
          amount,
          mlProbability: Number(mlProbability.toFixed(3)),
          recommendation,
          userDecision,
          timestamp: new Date().toISOString(),
        }

        set((state) => ({
          transactions: [transaction, ...state.transactions].slice(0, MAX_TRANSACTIONS),
        }))

        return transaction
      },
    }),
    {
      name: 'fraud-sim-store',
      storage,
      partialize: (state) => ({
        threshold: state.threshold,
        fraudWallets: state.fraudWallets,
        transactions: state.transactions,
      }),
    },
  ),
)

