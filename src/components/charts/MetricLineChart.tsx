import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface MetricLineChartProps {
  data: Array<{
    index: number
    precision: number
    recall: number
    f1: number
    label: string
  }>
}

const formatPercent = (value: number) => `${(value * 100).toFixed(0)}%`

export const MetricLineChart = ({ data }: MetricLineChartProps) => {
  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-slate-400">
        No telemetry yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} axisLine={false} />
        <YAxis
          domain={[0, 1]}
          tickFormatter={formatPercent}
          stroke="#94a3b8"
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
          }}
          formatter={(value: number) => formatPercent(value)}
        />
        <Line
          type="monotone"
          dataKey="precision"
          stroke="#38bdf8"
          strokeWidth={2}
          dot={false}
          name="Precision"
        />
        <Line
          type="monotone"
          dataKey="recall"
          stroke="#34d399"
          strokeWidth={2}
          dot={false}
          name="Recall"
        />
        <Line
          type="monotone"
          dataKey="f1"
          stroke="#f472b6"
          strokeWidth={2}
          dot={false}
          name="F1"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

