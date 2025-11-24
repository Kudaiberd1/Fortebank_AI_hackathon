import { type FormEvent, useEffect, useMemo, useState } from 'react'

import { Card } from '../components/Card'
import { HeaderBar } from '../components/HeaderBar'
import { StatWidget } from '../components/StatWidget'
import { TransactionsTable } from '../components/TransactionsTable'
import { useFraudStore } from '../state/useFraudStore'
import type { Decision, PendingResult } from '../types'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

const numberFormatter = (value: number) => (Number.isFinite(value) ? value.toFixed(2) : '0.00')
const percentFormatter = (value: number) =>
  Number.isFinite(value) ? `${(value * 100).toFixed(1)}%` : '0.0%'

const TransactionTester = () => {
  const [wallet, setWallet] = useState('')
  const [amount, setAmount] = useState('500')
  const [osVersion, setOsVersion] = useState('iOS 18.1')
  const [phoneModel, setPhoneModel] = useState('iPhone 16 Pro')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<PendingResult | null>(null)
  const [lastDecision, setLastDecision] = useState<Decision | null>(null)

  const threshold = useFraudStore((state) => state.threshold)
  const hasFraudFlag = useFraudStore((state) => state.hasFraudFlag)
  const addTransaction = useFraudStore((state) => state.addTransaction)
  const addWalletToFraudDb = useFraudStore((state) => state.addWalletToFraudDb)
  const transactions = useFraudStore((state) => state.transactions)
  const fraudWallets = useFraudStore((state) => state.fraudWallets)

  const recentTransactions = useMemo(() => transactions.slice(0, 10), [transactions])
  const accuracy = useMemo(() => {
    if (transactions.length === 0) return 0
    const aligned = transactions.filter((tx) => tx.recommendation === tx.userDecision).length
    return aligned / transactions.length
  }, [transactions])
  const walletHistory = useMemo(() => {
    if (!result) return null
    const normalized = result.wallet.trim().toLowerCase()
    const history = transactions.filter(
      (tx) => tx.wallet.trim().toLowerCase() === normalized,
    )
    return {
      total: history.length,
      blocked: history.filter((tx) => tx.userDecision === 'block').length,
      lastSeen: history[0]?.timestamp ?? null,
    }
  }, [result, transactions])
  useEffect(() => {
    setResult((prev) =>
      prev
        ? {
          ...prev,
          walletFlagged: hasFraudFlag(prev.wallet),
        }
        : prev,
    )
  }, [fraudWallets, hasFraudFlag])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLastDecision(null)

    if (!wallet.trim()) {
      setError('Wallet address is required.')
      return
    }

    const parsedAmount = Number(amount)
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be a positive number.')
      return
    }

    const mlProbability = Number(Math.random().toFixed(3))
    const walletFlagged = hasFraudFlag(wallet)
    const recommendation: PendingResult['recommendation'] =
      mlProbability > threshold || walletFlagged ? 'block' : 'trust'

    setResult({
      wallet: wallet.trim(),
      amount: parsedAmount,
      osVersion,
      phoneModel,
      mlProbability,
      walletFlagged,
      recommendation,
    })
  }

  const handleDecision = (decision: Decision) => {
    if (!result) return

    if (decision === 'block') {
      addWalletToFraudDb(result.wallet)
    }

    addTransaction({
      wallet: result.wallet,
      amount: result.amount,
      mlProbability: result.mlProbability,
      recommendation: result.recommendation,
      userDecision: decision,
    })

    setResult((prev) =>
      prev
        ? {
          ...prev,
          walletFlagged: decision === 'block' ? true : prev.walletFlagged,
        }
        : prev,
    )
    setLastDecision(decision)
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <HeaderBar
        title="Live Transaction Tester"
        subtitle="Simulate banking flows, stress-test the fraud brain, and capture decisions for analytics."
        actions={
          <div className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-brand.neon">
            Threshold {threshold.toFixed(2)}
          </div>
        }
      />
      <main className="flex flex-1 flex-col gap-8 bg-slate-950 px-8 py-8">
        <section className="grid grid-cols-1 gap-6 2xl:grid-cols-3">
          <Card
            title="Simulate a transaction"
            description="All inputs are synthetic; nothing leaves your device."
            padding="p-6"
          >
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="text-sm text-slate-400">Wallet address</label>
                <input
                  value={wallet}
                  onChange={(event) => setWallet(event.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none focus:border-brand.neon/70"
                  placeholder="0xABC123..."
                />
              </div>
              <div>
                <label className="text-sm text-slate-400">Amount (USD)</label>
                <input
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  type="number"
                  min={1}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none focus:border-brand.neon/70"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm text-slate-400">OS version</label>
                  <input
                    value={osVersion}
                    onChange={(event) => setOsVersion(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none focus:border-brand.neon/70"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-400">Phone model</label>
                  <input
                    value={phoneModel}
                    onChange={(event) => setPhoneModel(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none focus:border-brand.neon/70"
                  />
                </div>
              </div>
              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-gray-600/20 from-brand.neon/60 via-brand.neon/80 to-cyan-400/70 px-4 py-3 font-semibold text-white transition hover:shadow-lg hover:bg-gray-800/20"
              >
                Submit Transaction
              </button>
            </form>
          </Card>

          <Card
            title="Model insight"
            description="Real-time inference from the synthetic fraud brain."
            padding="p-0"
          >
            {result ? (
              <div className="space-y-5 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6">
                <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Wallet</p>
                  <p className="font-mono text-lg text-white">{result.wallet}</p>
                  <p className="text-sm text-slate-400">
                    {result.phoneModel} · {result.osVersion}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <StatWidget
                    label="ML probability"
                    value={`${(result.mlProbability * 100).toFixed(1)}%`}
                    tone={result.recommendation === 'block' ? 'negative' : 'positive'}
                  />
                  <StatWidget label="Amount" value={currency.format(result.amount)} tone="default" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Confidence</p>
                  <div className="mt-3 h-3 rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${result.recommendation === 'block'
                        ? 'bg-gradient-to-r from-rose-400 to-rose-600'
                        : 'bg-gradient-to-r from-emerald-400 to-emerald-600'
                        }`}
                      style={{ width: `${result.mlProbability * 100}%` }}
                    />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Recommendation</p>
                  <p className="mt-3 text-xl font-semibold text-white">
                    {result.recommendation === 'block' ? 'BLOCK IMMEDIATELY' : 'TRUST'}
                  </p>
                  <p className="text-sm text-slate-400">
                    Wallet history:{' '}
                    <span className={result.walletFlagged ? 'text-rose-300' : 'text-emerald-300'}>
                      {result.walletFlagged ? 'FLAGGED' : 'CLEAR'}
                    </span>
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => handleDecision('trust')}
                    className="flex-1 rounded-xl border border-emerald-400/60 bg-gradient-to-r from-emerald-500/30 to-emerald-600/40 px-4 py-3 font-semibold text-emerald-100 transition hover:scale-[1.01]"
                  >
                    Trust
                  </button>
                  <button
                    onClick={() => handleDecision('block')}
                    className="flex-1 rounded-xl border border-rose-400/60 bg-gradient-to-r from-rose-500/30 to-rose-600/40 px-4 py-3 font-semibold text-rose-100 transition hover:scale-[1.01]"
                  >
                    Block
                  </button>
                </div>
                {lastDecision && (
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                    Logged decision:{' '}
                    <span className="font-semibold uppercase text-white">{lastDecision}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-80 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 text-center text-slate-400">
                <p className="text-lg font-semibold text-white">Awaiting simulation</p>
                <p className="text-sm">
                  Enter a wallet + amount to see the ML fraud score in action.
                </p>
              </div>
            )}
          </Card>

          <Card
            title="Wallet health"
            description="Historical lens for the wallet you’re inspecting."
            padding="p-6"
          >
            {result ? (
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Status</p>
                  <p
                    className={`mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm ${result.walletFlagged
                      ? 'bg-rose-500/10 text-rose-200'
                      : 'bg-emerald-500/10 text-emerald-200'
                      }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${result.walletFlagged ? 'bg-rose-400' : 'bg-emerald-400'
                        }`}
                    />
                    {result.walletFlagged ? 'Flagged in local DB' : 'Clean history'}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <StatWidget
                    label="Analyst accuracy"
                    value={percentFormatter(accuracy)}
                    tone="positive"
                  />
                  <StatWidget
                    label="Threshold"
                    value={numberFormatter(threshold)}
                    tone="default"
                  />
                </div>
                {walletHistory && walletHistory.total > 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300">
                    <div className="flex items-center justify-between">
                      <span>Total decisions</span>
                      <span className="font-semibold text-white">{walletHistory.total}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span>Blocked</span>
                      <span className="font-semibold text-rose-300">{walletHistory.blocked}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span>Last seen</span>
                      <span className="font-mono text-xs text-slate-400">
                        {walletHistory.lastSeen
                          ? new Date(walletHistory.lastSeen).toLocaleString()
                          : '—'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-center text-sm text-slate-400">
                    No prior telemetry for this wallet yet.
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center text-center text-slate-400">
                <p className="text-lg font-semibold text-white">Select a wallet</p>
                <p className="text-sm">
                  Run a simulation to see tailored health insights for that account.
                </p>
              </div>
            )}
          </Card>
        </section>

        <Card
          title="Recent transactions"
          description="Latest 10 transactions stored on-device."
          padding="p-0"
        >
          <TransactionsTable transactions={recentTransactions} />
        </Card>
      </main>
    </div>
  )
}

export default TransactionTester

