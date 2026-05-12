import { useState } from 'react'
import type { AiCode, Faq } from '../../data/mockFaqs'

interface Props {
  faq?: Faq
  onCancel: () => void
  onSave: (faq: Faq) => void
}

export default function FaqEditor({ faq, onCancel, onSave }: Props) {
  const [question, setQuestion] = useState(faq?.question ?? '')
  const [answer, setAnswer] = useState(faq?.answer ?? '')
  const [active, setActive] = useState(faq?.active ?? true)
  const [availableFor, setAvailableFor] = useState<AiCode[]>(faq?.availableFor ?? ['audio'])

  const toggle = (code: AiCode) => {
    setAvailableFor((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    )
  }

  return (
    <div className="rounded-md border border-[#236092] bg-[var(--color-intranet-surface)] p-4 flex flex-col gap-3">
      <div>
        <label className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] block mb-1">
          Întrebare
        </label>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full rounded-md border border-[var(--color-intranet-border)] px-2 py-1.5 text-sm focus:outline-none focus:border-[#236092]"
        />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] block mb-1">
          Răspuns
        </label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full min-h-[90px] rounded-md border border-[var(--color-intranet-border)] px-2 py-1.5 text-sm focus:outline-none focus:border-[#236092]"
        />
      </div>
      <div className="flex items-center gap-6">
        <div>
          <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-1">
            Disponibil pentru
          </div>
          <div className="flex gap-3">
            {(['broker', 'audio'] as AiCode[]).map((code) => (
              <label key={code} className="flex items-center gap-1.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={availableFor.includes(code)}
                  onChange={() => toggle(code)}
                  className="w-4 h-4 accent-[#236092]"
                />
                {code === 'broker' ? 'Broker AI' : 'Audio AI'}
              </label>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-1.5 text-sm cursor-pointer self-end">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4 accent-[#236092]"
          />
          Activ
        </label>
      </div>
      <div className="flex justify-end gap-2 mt-1">
        <button
          onClick={onCancel}
          className="px-3 py-1.5 rounded-md text-sm border border-[var(--color-intranet-border)] hover:bg-[var(--color-intranet-hover)]"
        >
          Anulează
        </button>
        <button
          onClick={() =>
            onSave({
              id: faq?.id ?? `faq-new-${Date.now()}`,
              question,
              answer,
              active,
              availableFor,
              createdBy: faq?.createdBy ?? 'Tu',
              createdAt: faq?.createdAt ?? new Date().toISOString().slice(0, 10),
            })
          }
          className="px-3 py-1.5 rounded-md bg-[#236092] text-white text-sm hover:opacity-90"
        >
          Salvează
        </button>
      </div>
    </div>
  )
}
