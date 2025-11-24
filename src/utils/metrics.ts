import type { TransactionLog } from '../types'

export interface ConfusionMatrix {
  tp: number
  fp: number
  fn: number
  tn: number
}

export const buildConfusionMatrix = (transactions: TransactionLog[]): ConfusionMatrix => {
  return transactions.reduce(
    (acc, tx) => {
      const predictedFraud = tx.recommendation === 'block'
      const isFraud = tx.userDecision === 'block'

      if (predictedFraud && isFraud) acc.tp += 1
      else if (predictedFraud && !isFraud) acc.fp += 1
      else if (!predictedFraud && isFraud) acc.fn += 1
      else acc.tn += 1

      return acc
    },
    { tp: 0, fp: 0, fn: 0, tn: 0 },
  )
}

const safeDivide = (numerator: number, denominator: number) =>
  denominator === 0 ? 0 : numerator / denominator

export const calculateCoreMetrics = (matrix: ConfusionMatrix) => {
  const precision = safeDivide(matrix.tp, matrix.tp + matrix.fp)
  const recall = safeDivide(matrix.tp, matrix.tp + matrix.fn)
  const f1 =
    precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall)

  return { precision, recall, f1 }
}

export const buildMetricTimeline = (transactions: TransactionLog[]) => {
  const timeline: Array<{
    index: number
    precision: number
    recall: number
    f1: number
    label: string
  }> = []

  const matrix: ConfusionMatrix = { tp: 0, fp: 0, fn: 0, tn: 0 }

  transactions
    .slice()
    .reverse()
    .forEach((tx, idx) => {
      const predictedFraud = tx.recommendation === 'block'
      const isFraud = tx.userDecision === 'block'

      if (predictedFraud && isFraud) matrix.tp += 1
      else if (predictedFraud && !isFraud) matrix.fp += 1
      else if (!predictedFraud && isFraud) matrix.fn += 1
      else matrix.tn += 1

      const { precision, recall, f1 } = calculateCoreMetrics(matrix)

      timeline.push({
        index: idx + 1,
        precision,
        recall,
        f1,
        label: new Date(tx.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
    })

  return timeline
}

export const fraudDistribution = (transactions: TransactionLog[]) => ({
  fraud: transactions.filter((tx) => tx.userDecision === 'block').length,
  clean: transactions.filter((tx) => tx.userDecision === 'trust').length,
})

export const fraudWalletAggregates = (transactions: TransactionLog[]) => {
  const map = new Map<
    string,
    {
      wallet: string
      count: number
      lastSeen: string
    }
  >()

  transactions.forEach((tx) => {
    if (tx.userDecision !== 'block') return
    const entry = map.get(tx.wallet)
    if (!entry) {
      map.set(tx.wallet, {
        wallet: tx.wallet,
        count: 1,
        lastSeen: tx.timestamp,
      })
    } else {
      entry.count += 1
      if (new Date(tx.timestamp) > new Date(entry.lastSeen)) {
        entry.lastSeen = tx.timestamp
      }
    }
  })

  return Array.from(map.values()).sort((a, b) => b.count - a.count)
}

