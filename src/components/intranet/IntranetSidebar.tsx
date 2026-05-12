import { Home, Newspaper, Image, Wallet, Sparkles, LogOut, Sun, Moon } from 'lucide-react'
import { cn } from '../../lib/cn'

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'news', label: 'News', icon: Newspaper },
  { id: 'media', label: 'Media Library', icon: Image },
  { id: 'funds', label: 'Funds', icon: Wallet },
  { id: 'ai-training', label: 'AI Training', icon: Sparkles, isNew: true },
] as const

interface Props {
  dark: boolean
  onToggleDark: () => void
}

export default function IntranetSidebar({ dark, onToggleDark }: Props) {
  return (
    <aside className="w-[200px] shrink-0 bg-[var(--color-intranet-sidebar)] border-r border-[var(--color-intranet-border)] flex flex-col">
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-baseline text-xl font-bold tracking-tight">
          <span className="text-[#236092]">Trade</span>
          <span className="text-[#61A60E]">ville</span>
        </div>
      </div>
      <div className="border-b border-[var(--color-intranet-border)] mx-0" />

      <nav className="mt-5 flex flex-col gap-1.5 pr-2">
        {TABS.map((t) => {
          const Icon = t.icon
          const isActive = t.id === 'ai-training'
          return (
            <button
              key={t.id}
              className={cn(
                'flex items-center gap-2.5 pl-5 pr-6 py-2 text-[14px] text-left transition-colors rounded-r-pill',
                isActive
                  ? 'bg-[var(--color-intranet-tab-active)] text-white font-medium'
                  : 'bg-[var(--color-intranet-tab-bg)] text-[var(--color-intranet-text)] hover:bg-[var(--color-intranet-hover)]',
              )}
            >
              <Icon size={18} className={isActive ? 'text-white' : 'text-[var(--color-intranet-text-muted)]'} />
              <span>{t.label}</span>
              {'isNew' in t && t.isNew && !isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#61A60E]" />
              )}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto px-5 py-4 flex flex-col gap-3">
        <button
          onClick={onToggleDark}
          className="flex items-center gap-2 text-[13px] text-[var(--color-intranet-text-muted)] hover:text-[var(--color-intranet-text)]"
        >
          {dark ? <Sun size={14} /> : <Moon size={14} />}
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
        <button className="flex items-center gap-2 text-[13px] text-[var(--color-intranet-text-muted)] hover:text-[var(--color-intranet-text)]">
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
