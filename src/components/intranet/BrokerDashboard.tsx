import StatCard from './StatCard'

export default function BrokerDashboard() {
  return (
    <div className="flex flex-col gap-5 mt-4 relative">
      <span className="absolute top-0 right-0 px-2 py-1 rounded-pill text-[10px] uppercase tracking-wide bg-[#F1A23C20] text-[#A6731F] border border-[#F1A23C40]">
        În curs de implementare
      </span>
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Conversații active" value="—" accent="blue" />
        <StatCard label="Mesaje azi" value="—" accent="green" />
        <StatCard label="Întrebări nerezolvate" value="—" accent="neutral" />
        <StatCard label="Satisfacție medie" value="—" accent="neutral" />
      </div>
      <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-sidebar)] p-6 text-center text-sm text-[var(--color-intranet-text-muted)]">
        Conținut detaliat va fi adăugat după ce Audio AI e gata.
      </div>
    </div>
  )
}
