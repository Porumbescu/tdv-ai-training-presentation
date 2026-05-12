interface Props {
  label: string
  value: string | number
  delta?: string
  accent?: 'blue' | 'green' | 'neutral'
}

export default function StatCard({ label, value, delta, accent = 'neutral' }: Props) {
  const accentColor =
    accent === 'blue' ? '#236092' : accent === 'green' ? '#61A60E' : '#6B7280'
  return (
    <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] p-4 flex flex-col gap-1.5">
      <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)]">
        {label}
      </div>
      <div className="text-2xl font-semibold" style={{ color: accentColor }}>
        {value}
      </div>
      {delta && (
        <div className="text-[11px] text-[var(--color-intranet-text-muted)]">{delta}</div>
      )}
    </div>
  )
}
