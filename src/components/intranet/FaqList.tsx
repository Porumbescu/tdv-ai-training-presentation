import { useState } from 'react'
import { Plus, Edit3 } from 'lucide-react'
import { mockFaqs, type Faq } from '../../data/mockFaqs'
import AvailabilityChips from './AvailabilityChips'
import FaqEditor from './FaqEditor'

export default function FaqList() {
  const [faqs, setFaqs] = useState<Faq[]>(mockFaqs)
  const [editingId, setEditingId] = useState<string | 'new' | null>(null)

  const handleSave = (next: Faq) => {
    setFaqs((prev) => {
      const exists = prev.find((f) => f.id === next.id)
      return exists ? prev.map((f) => (f.id === next.id ? next : f)) : [next, ...prev]
    })
    setEditingId(null)
  }

  const editing =
    editingId === 'new'
      ? undefined
      : editingId
        ? faqs.find((f) => f.id === editingId)
        : null

  return (
    <div className="mt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[var(--color-intranet-text-muted)]">
          {faqs.length} întrebări salvate
        </div>
        <button
          onClick={() => setEditingId('new')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#236092] text-white text-sm hover:opacity-90"
        >
          <Plus size={14} />
          Adaugă întrebare
        </button>
      </div>

      {editingId && (
        <FaqEditor faq={editing ?? undefined} onCancel={() => setEditingId(null)} onSave={handleSave} />
      )}

      <div className="rounded-md border border-[var(--color-intranet-border)] bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--color-intranet-text-muted)] text-xs uppercase tracking-wide bg-[var(--color-intranet-sidebar)]">
              <th className="px-3 py-2">Întrebare</th>
              <th className="px-3 py-2">Răspuns</th>
              <th className="px-3 py-2">Disponibil pentru</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((f) => (
              <tr key={f.id} className="border-t border-[var(--color-intranet-border)]">
                <td className="px-3 py-2 font-medium">{f.question}</td>
                <td className="px-3 py-2 text-[var(--color-intranet-text-muted)] max-w-md truncate">
                  {f.answer}
                </td>
                <td className="px-3 py-2">
                  <AvailabilityChips availableFor={f.availableFor} />
                </td>
                <td className="px-3 py-2">
                  <span
                    className={
                      'inline-flex items-center px-2 py-0.5 rounded-pill text-[11px] ' +
                      (f.active
                        ? 'bg-[#61A60E20] text-[#3f6e0a]'
                        : 'bg-black/5 text-[var(--color-intranet-text-muted)]')
                    }
                  >
                    {f.active ? 'Activ' : 'Inactiv'}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <button
                    onClick={() => setEditingId(f.id)}
                    className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-black/5"
                  >
                    <Edit3 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
