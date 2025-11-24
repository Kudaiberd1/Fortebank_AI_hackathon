import type { ReactNode } from 'react'

interface HeaderBarProps {
  title: string
  subtitle?: string
  actions?: ReactNode
}

export const HeaderBar = ({ title, subtitle, actions }: HeaderBarProps) => (
  <header className="flex flex-col gap-3 border-b border-white/5 bg-slate-950/70 px-8 py-6 backdrop-blur">
    <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-brand.neon/70">Realtime</p>
        <h1 className="font-display text-3xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  </header>
)

