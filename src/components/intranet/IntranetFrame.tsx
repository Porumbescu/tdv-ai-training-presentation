import IntranetSidebar from './IntranetSidebar'
import { cn } from '../../lib/cn'

interface Props {
  children: React.ReactNode
  dark: boolean
  onToggleDark: () => void
}

export default function IntranetFrame({ children, dark, onToggleDark }: Props) {
  return (
    <div
      className={cn(
        'intranet-frame flex-1 flex rounded-card overflow-hidden border bg-[var(--color-intranet-bg)] text-[var(--color-intranet-text)] shadow-[0_8px_32px_rgba(0,0,0,0.35)] min-h-0 border-[var(--color-intranet-border)]',
        dark && 'dark',
      )}
    >
      <IntranetSidebar dark={dark} onToggleDark={onToggleDark} />
      <div className="flex-1 flex flex-col min-h-0 overflow-auto px-7 py-6">{children}</div>
    </div>
  )
}
