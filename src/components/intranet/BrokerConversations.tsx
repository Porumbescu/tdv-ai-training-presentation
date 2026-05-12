import { mockBrokerConversations } from '../../data/mockBrokerConversations'

export default function BrokerConversations() {
  return (
    <div className="mt-4 relative">
      <span className="absolute -top-1 right-0 px-2 py-1 rounded-pill text-[10px] uppercase tracking-wide bg-[#F1A23C20] text-[#A6731F] border border-[#F1A23C40]">
        Schiță
      </span>
      <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--color-intranet-text-muted)] text-xs uppercase tracking-wide bg-[var(--color-intranet-sidebar)]">
              <th className="px-3 py-2">Data</th>
              <th className="px-3 py-2">Client</th>
              <th className="px-3 py-2">Mesaje</th>
              <th className="px-3 py-2">Ultimul mesaj</th>
            </tr>
          </thead>
          <tbody>
            {mockBrokerConversations.map((c) => (
              <tr key={c.id} className="border-t border-[var(--color-intranet-border)]">
                <td className="px-3 py-2 text-mono text-xs">{c.date}</td>
                <td className="px-3 py-2">{c.clientName}</td>
                <td className="px-3 py-2">{c.messageCount}</td>
                <td className="px-3 py-2 text-[var(--color-intranet-text-muted)]">{c.lastMessage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
