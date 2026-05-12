import { cn } from '../../lib/cn'

interface Tab {
  id: string
  label: string
}

interface Props {
  tabs: Tab[]
  selected: string
  onSelect: (id: string) => void
}

export default function SubTabs({ tabs, selected, onSelect }: Props) {
  return (
    <div className="flex gap-2 border-b border-[var(--color-intranet-border)]">
      {tabs.map((t) => {
        const isActive = t.id === selected
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={cn(
              'px-3 py-2 text-sm transition-colors -mb-px border-b-2',
              isActive
                ? 'border-[var(--color-intranet-tab-active)] text-[var(--color-intranet-tab-active)] font-medium'
                : 'border-transparent text-[var(--color-intranet-text-muted)] hover:text-[var(--color-intranet-text)]',
            )}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
