import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Transaction Tester', to: '/' },
  { label: 'Analytics Dashboard', to: '/analytics' },
]

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 z-20 flex h-full w-64 flex-col border-r border-white/5 bg-slate-950/90 p-6 backdrop-blur-md">
      <div className="mb-10">
        <div className="text-xs uppercase tracking-[0.5em] text-slate-400">Forte</div>
        <p className="mt-2 font-display text-2xl font-semibold text-white">
          Fraud Sentinel
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'block rounded-xl px-4 py-3 text-sm font-medium transition-all',
                'border border-transparent hover:border-white/10 hover:bg-white/5 hover:text-white',
                isActive
                  ? 'bg-brand.neon/10 border-brand.neon/40 text-brand.neon shadow-glass'
                  : 'text-slate-300',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/5 bg-gradient-to-br from-white/5 via-white/0 to-brand.neon/10 p-4 text-xs text-slate-400">
        <p className="font-semibold text-slate-100">Offline-first</p>
        <p>All simulations run locally with persisted telemetry.</p>
      </div>
    </aside>
  )
}

