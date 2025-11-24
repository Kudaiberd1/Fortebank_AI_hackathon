import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface WalletBarChartProps {
  data: Array<{ wallet: string; count: number }>
}

export const WalletBarChart = ({ data }: WalletBarChartProps) => {
  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-slate-400">
        No blocked wallets yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data}>
        <XAxis
          dataKey="wallet"
          stroke="#94a3b8"
          tickLine={false}
          axisLine={false}
          tickFormatter={(value: string) => value.slice(0, 6) + '…'}
        />
        <YAxis allowDecimals={false} stroke="#94a3b8" tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
          }}
        />
        <Bar dataKey="count" fill="#f472b6" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

