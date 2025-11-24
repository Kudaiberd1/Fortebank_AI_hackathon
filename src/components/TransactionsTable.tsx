import type { TransactionLog } from '../types'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

const formatTime = (timestamp: string) =>
  new Date(timestamp).toLocaleString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    day: 'numeric',
  })

const badgeClasses = {
  block: 'bg-rose-500/10 text-rose-300 border border-rose-500/30',
  trust: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30',
}

interface TransactionsTableProps {
  transactions: TransactionLog[]
}

export const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
  if (transactions.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center text-center text-slate-400">
        <p className="font-medium text-white">No data yet</p>
        <p className="text-sm">Run a test transaction to see live telemetry.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto px-7">
      <table className="min-w-full text-left text-sm">
        <thead className="text-slate-400">
          <tr>
            <th className="px-4 py-3 font-medium">Wallet</th>
            <th className="px-4 py-3 font-medium">Amount</th>
            <th className="px-4 py-3 font-medium">ML Prob</th>
            <th className="px-4 py-3 font-medium">Recommendation</th>
            <th className="px-4 py-3 font-medium">User Decision</th>
            <th className="px-4 py-3 font-medium">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-200">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-white/5">
              <td className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wide text-slate-300">
                {tx.wallet}
              </td>
              <td className="px-4 py-3">{currency.format(tx.amount)}</td>
              <td className="px-4 py-3">{(tx.mlProbability * 100).toFixed(1)}%</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-3 py-1 text-xs ${badgeClasses[tx.recommendation]}`}>
                  {tx.recommendation.toUpperCase()}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-3 py-1 text-xs ${badgeClasses[tx.userDecision]}`}>
                  {tx.userDecision.toUpperCase()}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-400">{formatTime(tx.timestamp)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

