interface StatWidgetProps {
  label: string
  value: string
  delta?: string
  tone?: 'default' | 'positive' | 'negative'
}

const toneClasses: Record<NonNullable<StatWidgetProps['tone']>, string> = {
  default: 'text-white',
  positive: 'text-emerald-300',
  negative: 'text-rose-300',
}

export const StatWidget = ({
  label,
  value,
  delta,
  tone = 'default',
}: StatWidgetProps) => (
  <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-4">
    <p className="text-xs uppercase tracking-[0.4em] text-slate-500">{label}</p>
    <p className={`mt-3 font-display text-3xl font-semibold ${toneClasses[tone]}`}>
      {value}
    </p>
    {delta && <p className="text-xs text-slate-400">vs last hour {delta}</p>}
  </div>
)


