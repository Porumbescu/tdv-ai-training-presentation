import { useState } from 'react'
import { motion } from 'motion/react'
import { X, FileText, Quote } from 'lucide-react'
import { mockReviews } from '../../data/mockReviews'
import { mockFaqs } from '../../data/mockFaqs'
import { mockDocuments } from '../../data/mockDocuments'

interface Props {
  reviewId: string
  onClose: () => void
  onOpenQuestion: (questionId: string) => void
  onOpenDocument: (documentId: string) => void
}

export default function AudioReviewDetail({ reviewId, onClose, onOpenQuestion, onOpenDocument }: Props) {
  const review = mockReviews.find((r) => r.id === reviewId)
  const [reviewed, setReviewed] = useState(review?.reviewed ?? false)
  const [comment, setComment] = useState(review?.helpdeskComment ?? '')

  if (!review) return null

  const citedFaqs = mockFaqs.filter((f) => review.citedFaqIds.includes(f.id))
  const citedDocs = mockDocuments.filter((d) => review.citedDocumentIds.includes(d.id))

  const gradeColor = review.grade >= 8 ? '#61A60E' : review.grade >= 6 ? '#F1A23C' : '#E5484D'

  return (
    <motion.div
      className="absolute inset-0 bg-[var(--color-intranet-bg)] flex flex-col"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between border-b border-[var(--color-intranet-border)] px-7 py-4">
        <div>
          <div className="text-sm font-medium text-[var(--color-intranet-text)]">
            {review.agentName} · {review.clientName}
          </div>
          <div className="text-xs text-[var(--color-intranet-text-muted)] text-mono">{review.date}</div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-[var(--color-intranet-hover)]"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-0 overflow-hidden">
        <div className="overflow-auto px-7 py-5 border-r border-[var(--color-intranet-border)]">
          <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-2">
            Transcript
          </div>
          <pre className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--color-intranet-text)] font-sans">
            {review.transcriptText}
          </pre>
        </div>

        <div className="overflow-auto px-7 py-5 flex flex-col gap-5">
          <section>
            <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-2">
              Sumar
            </div>
            <div className="text-sm leading-relaxed">{review.summary}</div>
          </section>

          <section className="flex items-center gap-4">
            <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)]">
              Notă
            </div>
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full text-xl font-bold border-4"
              style={{ borderColor: gradeColor, color: gradeColor, backgroundColor: `${gradeColor}10` }}
            >
              {review.grade.toFixed(1)}
            </div>
            <div className="text-xs text-[var(--color-intranet-text-muted)]">din 10</div>
          </section>

          <section>
            <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-2">
              Explicație
            </div>
            <div className="text-sm leading-relaxed">{review.explanation}</div>
            {citedFaqs.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {citedFaqs.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => onOpenQuestion(f.id)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-pill border border-[#236092] text-[#236092] text-[11px] bg-[#23609210] hover:bg-[#23609225] transition-colors cursor-pointer"
                    title="Vezi întrebarea în tab-ul Întrebări"
                  >
                    <Quote size={11} />
                    {f.question}
                  </button>
                ))}
              </div>
            )}
          </section>

          {citedDocs.length > 0 && (
            <section>
              <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] mb-2">
                Documente folosite
              </div>
              <ul className="flex flex-col gap-1.5">
                {citedDocs.map((d) => (
                  <li key={d.id}>
                    <button
                      onClick={() => onOpenDocument(d.id)}
                      className="flex items-center gap-2 text-sm text-[var(--color-intranet-text)] hover:text-[#236092] transition-colors cursor-pointer text-left"
                      title="Vezi documentul în tab-ul Documente"
                    >
                      <FileText size={14} className="text-[#236092]" />
                      <span className="underline-offset-2 hover:underline">{d.filename}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="border-t border-[var(--color-intranet-border)] pt-4">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={reviewed}
                onChange={(e) => setReviewed(e.target.checked)}
                className="w-4 h-4 accent-[#236092]"
              />
              Verificat de helpdesk
            </label>
            <div className="mt-3">
              <label className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)] block mb-1.5">
                Comentariu helpdesk
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Adaugă observații..."
                className="w-full min-h-[80px] rounded-md border border-[var(--color-intranet-border)] p-2 text-sm focus:outline-none focus:border-[#236092]"
              />
            </div>
            <div className="mt-3 flex justify-end">
              <button className="px-4 py-1.5 rounded-md bg-[#236092] text-white text-sm hover:opacity-90">
                Salvează
              </button>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  )
}
