import { cn } from '../../lib/cn'

export type TopTabId = 'broker' | 'audio' | 'faq' | 'stats' | 'docs'

interface Props {
  selected: TopTabId
  onSelect: (id: TopTabId) => void
}

const TABS: { id: TopTabId; label: string }[] = [
  { id: 'broker', label: 'Broker AI' },
  { id: 'audio', label: 'Audio AI' },
  { id: 'faq', label: 'Întrebări' },
  { id: 'docs', label: 'Documente' },
  { id: 'stats', label: 'Statistici' },
]

export default function TopTabs({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {TABS.map((t) => {
        const isActive = t.id === selected
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={cn(
              'px-4 py-1.5 rounded-pill text-sm transition-colors',
              isActive
                ? 'bg-[var(--color-intranet-tab-active)] text-white font-medium'
                : 'bg-[var(--color-intranet-tab-bg)] text-[var(--color-intranet-text)] hover:bg-[var(--color-intranet-hover)]',
            )}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
