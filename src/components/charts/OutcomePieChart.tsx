import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

interface OutcomePieChartProps {
  fraud: number
  clean: number
}

const COLORS = ['#f87171', '#34d399']

export const OutcomePieChart = ({ fraud, clean }: OutcomePieChartProps) => {
  const total = fraud + clean
  const data =
    total === 0
      ? []
      : [
          { name: 'Fraud', value: fraud },
          { name: 'Clean', value: clean },
        ]

  if (data.length === 0) {
    return (
      <div className="flex h-56 flex-col items-center justify-center text-slate-400">
        No data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
          }}
          formatter={(value: number, name: string) => [`${value}`, name]}
        />
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={6}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}

