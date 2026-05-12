import IntranetSidebar from './IntranetSidebar'

interface Props {
  children: React.ReactNode
}

export default function IntranetFrame({ children }: Props) {
  return (
    <div className="intranet-frame flex-1 flex rounded-card overflow-hidden border border-[var(--color-intranet-border)] bg-[var(--color-intranet-bg)] text-[var(--color-intranet-text)] shadow-[0_8px_32px_rgba(0,0,0,0.35)] min-h-0">
      <IntranetSidebar />
      <div className="flex-1 flex flex-col min-h-0 overflow-auto px-7 py-6">{children}</div>
    </div>
  )
}
