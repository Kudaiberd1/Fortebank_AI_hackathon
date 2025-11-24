import { useMemo } from 'react'

import { Card } from '../components/Card'
import { HeaderBar } from '../components/HeaderBar'
import { StatWidget } from '../components/StatWidget'
import { ThresholdSlider } from '../components/ThresholdSlider'
import { MetricLineChart } from '../components/charts/MetricLineChart'
import { OutcomePieChart } from '../components/charts/OutcomePieChart'
import { WalletBarChart } from '../components/charts/WalletBarChart'
import { useFraudStore } from '../state/useFraudStore'
import {
  buildConfusionMatrix,
  buildMetricTimeline,
  calculateCoreMetrics,
  fraudDistribution,
  fraudWalletAggregates,
} from '../utils/metrics'

const formatPercent = (value: number) => `${(value * 100).toFixed(1)}%`

const AnalyticsDashboard = () => {
  const threshold = useFraudStore((state) => state.threshold)
  const setThreshold = useFraudStore((state) => state.setThreshold)
  const transactions = useFraudStore((state) => state.transactions)

  const matrix = useMemo(() => buildConfusionMatrix(transactions), [transactions])
  const metrics = useMemo(() => calculateCoreMetrics(matrix), [matrix])
  const timeline = useMemo(() => buildMetricTimeline(transactions), [transactions])
  const distribution = useMemo(() => fraudDistribution(transactions), [transactions])
  const walletLeaderboard = useMemo(
    () => fraudWalletAggregates(transactions).slice(0, 6),
    [transactions],
  )

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <HeaderBar
        title="Analytics dashboard"
        subtitle="Live precision, recall, and analyst overrides backed solely by local storage."
        actions={
          <div className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-brand.neon">
            {transactions.length} tx
          </div>
        }
      />
      <main className="flex flex-1 flex-col gap-6 bg-slate-950 px-8 py-8">
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card title="Model metrics" padding="p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatWidget label="Precision" value={formatPercent(metrics.precision)} />
              <StatWidget label="Recall" value={formatPercent(metrics.recall)} />
              <StatWidget label="F1 score" value={formatPercent(metrics.f1)} />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead className="text-slate-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium"> </th>
                    <th className="px-4 py-3 text-left font-medium">Predicted fraud</th>
                    <th className="px-4 py-3 text-left font-medium">Predicted clean</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-400">Actual fraud</td>
                    <td className="px-4 py-3">{matrix.tp} TP</td>
                    <td className="px-4 py-3">{matrix.fn} FN</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-400">Actual clean</td>
                    <td className="px-4 py-3">{matrix.fp} FP</td>
                    <td className="px-4 py-3">{matrix.tn} TN</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Threshold control" description="Shift the ML action boundary." padding="p-6">
            <ThresholdSlider value={threshold} onChange={setThreshold} />
            <p className="mt-4 text-sm text-slate-400">
              Lowering the slider increases recall at the cost of false positives. The new
              threshold immediately affects the live tester.
            </p>
          </Card>

          <Card title="Outcome mix" description="Fraud vs clean analyst calls." padding="p-6">
            <OutcomePieChart fraud={distribution.fraud} clean={distribution.clean} />
          </Card>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card
            title="Precision · Recall · F1"
            description="Each point represents cumulative metrics up to that decision."
            padding="p-6"
          >
            <MetricLineChart data={timeline} />
          </Card>
          <Card
            title="Top wallet names by fraud frequency"
            description="Who trips the alarms most often."
            padding="p-6"
          >
            <WalletBarChart data={walletLeaderboard} />
          </Card>
        </section>

        <Card
          title="Fraud wallets table"
          description="Offline blocklist derived from analyst calls."
          padding="p-0"
        >
          {walletLeaderboard.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center text-slate-400">
              No data yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Wallet</th>
                    <th className="px-4 py-3 font-medium">Fraud count</th>
                    <th className="px-4 py-3 font-medium">Last seen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {walletLeaderboard.map((wallet) => (
                    <tr key={wallet.wallet} className="hover:bg-white/5">
                      <td className="px-4 py-3 font-mono text-xs uppercase tracking-wide">
                        {wallet.wallet}
                      </td>
                      <td className="px-4 py-3">{wallet.count}</td>
                      <td className="px-4 py-3 text-slate-400">
                        {new Date(wallet.lastSeen).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  )
}

export default AnalyticsDashboard

