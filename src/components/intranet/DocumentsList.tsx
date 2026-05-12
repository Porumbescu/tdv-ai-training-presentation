import { useEffect, useRef, useState } from 'react'
import { UploadCloud, FileText, FileType2 } from 'lucide-react'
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
  const focusedCardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (focusId && focusedCardRef.current) {
      focusedCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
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
      <div className="rounded-md border-2 border-dashed border-[var(--color-intranet-border)] bg-[var(--color-intranet-sidebar)] p-6 flex flex-col items-center gap-2 text-[var(--color-intranet-text-muted)]">
        <UploadCloud size={28} className="text-[#236092]" />
        <div className="text-sm">Trage fișiere aici sau apasă pentru a încărca</div>
        <div className="text-[11px]">Suportă PDF și DOCX</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {docs.map((d) => {
          const isFocused = focusId === d.id
          return (
            <div
              key={d.id}
              ref={isFocused ? focusedCardRef : undefined}
              className={cn(
                'rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] p-4 flex flex-col gap-2.5',
                isFocused && 'focus-highlight',
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-[#23609210] flex items-center justify-center shrink-0">
                  {d.fileType === 'pdf' ? (
                    <FileText size={20} className="text-[#236092]" />
                  ) : (
                    <FileType2 size={20} className="text-[#236092]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{d.filename}</div>
                  <div className="text-xs text-[var(--color-intranet-text-muted)]">
                    {formatSize(d.sizeBytes)} · {d.uploadedBy} · {d.uploadedAt}
                  </div>
                </div>
              </div>

              {editingId === d.id ? (
                <div className="flex flex-col gap-2 mt-1">
                  <div className="text-[11px] uppercase tracking-wide text-[var(--color-intranet-text-muted)]">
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
                  <button
                    onClick={() => setEditingId(null)}
                    className="self-end px-2.5 py-1 rounded-md text-xs bg-[#236092] text-white hover:opacity-90"
                  >
                    Gata
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <AvailabilityChips availableFor={d.availableFor} />
                  <button
                    onClick={() => setEditingId(d.id)}
                    className="text-xs text-[#236092] hover:underline"
                  >
                    Editează acces
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
