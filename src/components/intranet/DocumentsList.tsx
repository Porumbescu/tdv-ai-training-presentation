import { Fragment, useEffect, useRef, useState } from 'react'
import { UploadCloud, FileText, FileType2, Edit3 } from 'lucide-react'
import { cn } from '../../lib/cn'
import { mockDocuments, type DocumentItem } from '../../data/mockDocuments'
import type { AiCode } from '../../data/mockFaqs'
import AvailabilityChips from './AvailabilityChips'

interface Props {
  focusId?: string | null
}

export default function DocumentsList({ focusId }: Props) {
  const [docs, setDocs] = useState<DocumentItem[]>(mockDocuments)
  const [editingId, setEditingId] = useState<string | null>(null)
  const focusedRowRef = useRef<HTMLTableRowElement | null>(null)

  useEffect(() => {
    if (focusId && focusedRowRef.current) {
      focusedRowRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [focusId])

  const toggleAvailability = (docId: string, code: AiCode) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              availableFor: d.availableFor.includes(code)
                ? d.availableFor.filter((c) => c !== code)
                : [...d.availableFor, code],
            }
          : d,
      ),
    )
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[var(--color-intranet-text-muted)]">
          {docs.length} documente salvate
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#236092] text-white text-sm hover:opacity-90">
          <UploadCloud size={14} />
          Încarcă document
        </button>
      </div>

      <div className="rounded-md border-2 border-dashed border-[var(--color-intranet-border)] bg-[var(--color-intranet-sidebar)] p-4 flex items-center gap-3 text-[var(--color-intranet-text-muted)]">
        <UploadCloud size={20} className="text-[#236092] shrink-0" />
        <div className="text-[13px]">
          Trage fișiere aici sau apasă „Încarcă document". Suportă PDF și DOCX.
        </div>
      </div>

      <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--color-intranet-text-muted)] text-xs uppercase tracking-wide bg-[var(--color-intranet-sidebar)]">
              <th className="px-3 py-2">Document</th>
              <th className="px-3 py-2">Tip</th>
              <th className="px-3 py-2">Încărcat de</th>
              <th className="px-3 py-2">Data</th>
              <th className="px-3 py-2">Disponibil pentru</th>
              <th className="px-3 py-2 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {docs.map((d) => {
              const isFocused = focusId === d.id
              const isEditing = editingId === d.id
              return (
                <Fragment key={d.id}>
                  <tr
                    ref={isFocused ? focusedRowRef : undefined}
                    className={cn(
                      'border-t border-[var(--color-intranet-border)]',
                      isFocused && 'focus-highlight',
                    )}
                  >
                    <td className="px-3 py-2 font-medium">
                      <div className="flex items-center gap-2">
                        {d.fileType === 'pdf' ? (
                          <FileText size={14} className="text-[#236092] shrink-0" />
                        ) : (
                          <FileType2 size={14} className="text-[#236092] shrink-0" />
                        )}
                        <span className="truncate">{d.filename}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-[var(--color-intranet-text-muted)] uppercase text-xs">
                      {d.fileType}
                    </td>
                    <td className="px-3 py-2 text-[var(--color-intranet-text-muted)]">{d.uploadedBy}</td>
                    <td className="px-3 py-2 text-[var(--color-intranet-text-muted)] text-mono text-xs">
                      {d.uploadedAt}
                    </td>
                    <td className="px-3 py-2">
                      <AvailabilityChips availableFor={d.availableFor} />
                    </td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => setEditingId(isEditing ? null : d.id)}
                        className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-[var(--color-intranet-hover)]"
                      >
                        <Edit3 size={14} />
                      </button>
                    </td>
                  </tr>
                  {isEditing && (
                    <tr className="border-t border-[var(--color-intranet-border)] bg-[var(--color-intranet-sidebar)]">
                      <td colSpan={6} className="px-3 py-3">
                        <div className="flex items-center gap-6">
                          <div>
                            <div className="text-[11px] uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-1">
                              Disponibil pentru
                            </div>
                            <div className="flex gap-3">
                              {(['broker', 'audio'] as AiCode[]).map((code) => (
                                <label key={code} className="flex items-center gap-1.5 text-sm cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={d.availableFor.includes(code)}
                                    onChange={() => toggleAvailability(d.id, code)}
                                    className="w-4 h-4 accent-[#236092]"
                                  />
                                  {code === 'broker' ? 'Broker AI' : 'Audio AI'}
                                </label>
                              ))}
                            </div>
                          </div>
                          <button
                            onClick={() => setEditingId(null)}
                            className="ml-auto px-3 py-1.5 rounded-md text-xs bg-[#236092] text-white hover:opacity-90"
                          >
                            Gata
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
