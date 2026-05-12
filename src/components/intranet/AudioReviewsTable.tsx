import { useMemo, useState } from 'react'
import { Download, Circle } from 'lucide-react'
import { cn } from '../../lib/cn'
import { mockReviews, type AudioReview } from '../../data/mockReviews'

type Filter = 'all' | 'pending' | 'reviewed'

interface Props {
  onOpenReview: (id: string) => void
}

export default function AudioReviewsTable({ onOpenReview }: Props) {
  const [filter, setFilter] = useState<Filter>('all')

  const rows = useMemo(() => {
    const filtered = mockReviews.filter((r) => {
      if (filter === 'pending') return !r.reviewed
      if (filter === 'reviewed') return r.reviewed
      return true
    })
    return [...filtered].sort((a, b) => Number(a.reviewed) - Number(b.reviewed))
  }, [filter])

  return (
    <div className="mt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <FilterPills value={filter} onChange={setFilter} />
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--color-intranet-border)] text-sm hover:bg-[var(--color-intranet-hover)]">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--color-intranet-text-muted)] text-xs uppercase tracking-wide bg-[var(--color-intranet-sidebar)]">
              <th className="px-3 py-2 w-10"></th>
              <th className="px-3 py-2">Data</th>
              <th className="px-3 py-2">Agent</th>
              <th className="px-3 py-2">Client</th>
              <th className="px-3 py-2">Durată</th>
              <th className="px-3 py-2">Notă</th>
              <th className="px-3 py-2">Verificat</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.id}
                onClick={() => onOpenReview(r.id)}
                className={cn(
                  'border-t border-[var(--color-intranet-border)] cursor-pointer hover:bg-[var(--color-intranet-sidebar)]',
                  r.reviewed && 'opacity-60',
                )}
              >
                <td className="px-3 py-2">
                  {!r.reviewed && (
                    <Circle size={10} fill="#F1A23C" stroke="#F1A23C" className="animate-pulse" />
                  )}
                </td>
                <td className="px-3 py-2 text-mono text-xs">{r.date}</td>
                <td className="px-3 py-2">{r.agentName}</td>
                <td className="px-3 py-2">{r.clientName}</td>
                <td className="px-3 py-2">{formatDuration(r.durationSeconds)}</td>
                <td className="px-3 py-2">
                  <GradeBadge grade={r.grade} />
                </td>
                <td className="px-3 py-2 text-xs text-[var(--color-intranet-text-muted)]">
                  {r.reviewed ? `${r.reviewedBy} · ${r.reviewedAt}` : 'în așteptare'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function FilterPills({ value, onChange }: { value: Filter; onChange: (v: Filter) => void }) {
  const opts: { id: Filter; label: string }[] = [
    { id: 'all', label: 'Toate' },
    { id: 'pending', label: 'În așteptare' },
    { id: 'reviewed', label: 'Verificate' },
  ]
  return (
    <div className="flex gap-1.5">
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'px-3 py-1 rounded-pill text-xs',
            value === o.id
              ? 'bg-[var(--color-intranet-tab-active)] text-white font-medium'
              : 'bg-[var(--color-intranet-tab-bg)] text-[var(--color-intranet-text)] hover:bg-[var(--color-intranet-hover)]',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function GradeBadge({ grade }: { grade: number }) {
  const color = grade >= 8 ? '#61A60E' : grade >= 6 ? '#F1A23C' : '#E5484D'
  return (
    <span
      className="inline-flex items-center justify-center w-12 h-6 rounded-pill text-xs font-semibold"
      style={{ backgroundColor: `${color}20`, color }}
    >
      {grade.toFixed(1)}
    </span>
  )
}

function formatDuration(s: number) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
}

export type { AudioReview }
