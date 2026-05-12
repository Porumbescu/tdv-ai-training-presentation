import { TrendingUp, MessageCircleQuestion, FileText } from 'lucide-react'
import { mockFaqs } from '../../data/mockFaqs'
import { mockDocuments } from '../../data/mockDocuments'

interface UsageRow {
  id: string
  label: string
  count: number
  avgGrade: number
}

const QUESTION_STATS: UsageRow[] = [
  { id: 'faq-1', label: 'Care e comisionul pentru tranzacții sub 1000 RON?', count: 43, avgGrade: 8.7 },
  { id: 'faq-4', label: 'Care e programul de tranzacționare BVB?', count: 28, avgGrade: 8.4 },
  { id: 'faq-2', label: 'Cum deschid un cont demo?', count: 19, avgGrade: 9.1 },
  { id: 'faq-3', label: 'Ce documente sunt necesare pentru retragere?', count: 12, avgGrade: 6.2 },
  { id: 'faq-5', label: 'Suport pentru aplicația mobilă?', count: 2, avgGrade: 7.5 },
]

const DOCUMENT_STATS: UsageRow[] = [
  { id: 'doc-1', label: 'Ghid comisioane 2026.pdf', count: 51, avgGrade: 8.5 },
  { id: 'doc-4', label: 'Politica de retragere fonduri.pdf', count: 22, avgGrade: 7.0 },
  { id: 'doc-2', label: 'Procedură deschidere cont.docx', count: 14, avgGrade: 8.9 },
  { id: 'doc-3', label: 'Răspunsuri standard helpdesk.pdf', count: 6, avgGrade: 7.8 },
]

export default function StatisticsPanel() {
  const totalQuestionCitations = QUESTION_STATS.reduce((sum, r) => sum + r.count, 0)
  const totalDocCitations = DOCUMENT_STATS.reduce((sum, r) => sum + r.count, 0)
  const maxQuestion = Math.max(...QUESTION_STATS.map((r) => r.count))
  const maxDoc = Math.max(...DOCUMENT_STATS.map((r) => r.count))

  return (
    <div className="mt-4 flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-3">
        <SummaryCard
          icon={TrendingUp}
          label="Total citări (luna asta)"
          value={String(totalQuestionCitations + totalDocCitations)}
          delta={`${mockFaqs.length} întrebări, ${mockDocuments.length} documente`}
        />
        <SummaryCard
          icon={MessageCircleQuestion}
          label="Cea mai folosită întrebare"
          value={`${QUESTION_STATS[0].count} citări`}
          delta={truncate(QUESTION_STATS[0].label, 42)}
        />
        <SummaryCard
          icon={FileText}
          label="Cel mai folosit document"
          value={`${DOCUMENT_STATS[0].count} citări`}
          delta={DOCUMENT_STATS[0].label}
        />
      </div>

      <UsageTable
        title="Cele mai folosite întrebări"
        rows={QUESTION_STATS}
        total={totalQuestionCitations}
        max={maxQuestion}
        accent="#236092"
      />

      <UsageTable
        title="Cele mai folosite documente"
        rows={DOCUMENT_STATS}
        total={totalDocCitations}
        max={maxDoc}
        accent="#61A60E"
      />
    </div>
  )
}

interface SummaryCardProps {
  icon: typeof TrendingUp
  label: string
  value: string
  delta: string
}

function SummaryCard({ icon: Icon, label, value, delta }: SummaryCardProps) {
  return (
    <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] p-4 flex gap-3">
      <div className="w-10 h-10 rounded-md bg-[#23609210] flex items-center justify-center shrink-0">
        <Icon size={18} className="text-[#236092]" />
      </div>
      <div className="flex flex-col min-w-0">
        <div className="text-xs uppercase tracking-wide text-[var(--color-intranet-text-muted)]">
          {label}
        </div>
        <div className="text-lg font-semibold text-[var(--color-intranet-text)]">{value}</div>
        <div className="text-[11px] text-[var(--color-intranet-text-muted)] truncate">{delta}</div>
      </div>
    </div>
  )
}

interface UsageTableProps {
  title: string
  rows: UsageRow[]
  total: number
  max: number
  accent: string
}

function UsageTable({ title, rows, total, max, accent }: UsageTableProps) {
  return (
    <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--color-intranet-border)] text-sm font-medium">
        {title}
      </div>
      <div className="flex flex-col divide-y divide-[var(--color-intranet-border)]">
        {rows.map((r) => {
          const pct = total > 0 ? (r.count / total) * 100 : 0
          const barWidth = max > 0 ? (r.count / max) * 100 : 0
          const gradeColor = r.avgGrade >= 8 ? '#61A60E' : r.avgGrade >= 6 ? '#F1A23C' : '#E5484D'
          return (
            <div key={r.id} className="px-4 py-2.5 flex items-center gap-4 text-sm">
              <div className="flex-1 min-w-0">
                <div className="truncate">{r.label}</div>
                <div className="mt-1 h-1.5 rounded-pill bg-[var(--color-intranet-hover)] overflow-hidden">
                  <div
                    className="h-full rounded-pill"
                    style={{ width: `${barWidth}%`, backgroundColor: accent }}
                  />
                </div>
              </div>
              <div className="w-14 text-right text-mono text-xs text-[var(--color-intranet-text-muted)]">
                {r.count}
              </div>
              <div className="w-10 text-right text-mono text-xs text-[var(--color-intranet-text-muted)]">
                {pct.toFixed(0)}%
              </div>
              <span
                className="inline-flex items-center justify-center w-12 h-6 rounded-pill text-xs font-semibold"
                style={{ backgroundColor: `${gradeColor}20`, color: gradeColor }}
              >
                {r.avgGrade.toFixed(1)}
              </span>
            </div>
          )
        })}
      </div>
      <div className="px-4 py-2 border-t border-[var(--color-intranet-border)] text-[11px] text-[var(--color-intranet-text-muted)] bg-[var(--color-intranet-sidebar)]">
        Nota afișată e media gradings-urilor în care a fost citată
      </div>
    </div>
  )
}

function truncate(s: string, max: number) {
  return s.length > max ? s.slice(0, max - 1) + '…' : s
}
