import type { PropsWithChildren, ReactNode } from 'react'

interface CardProps extends PropsWithChildren {
  title?: string
  description?: string
  action?: ReactNode
  padding?: string
}

export const Card = ({
  title,
  description,
  action,
  children,
  padding = 'p-6',
}: CardProps) => {
  return (
    <section
      className={`rounded-2xl border border-white/5 bg-white/5 text-slate-100 shadow-glass ${padding}`}
    >
      {(title || description || action) && (
        <div className="mb-4 flex flex-wrap items-center gap-4">
          <div className="flex-1 p-7">
            {title && <h2 className="font-display text-xl text-white">{title}</h2>}
            {description && <p className="text-sm text-slate-400">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

