import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Key, Link as LinkIcon } from 'lucide-react'
import StageShell from '../components/StageShell'
import type { StageProps } from './Stage0Architecture'

interface Column {
  name: string
  type: string
  pk?: boolean
  fk?: boolean
}

interface Table {
  id: string
  name: string
  scope: 'shared' | 'audio' | 'junction'
  columns: Column[]
  x: number
  y: number
  appearAt: number
}

const TABLES: Table[] = [
  {
    id: 'ai_models',
    name: 'ai_models',
    scope: 'shared',
    appearAt: 0,
    x: 38, y: 0,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'name', type: 'text' },
      { name: 'code', type: 'text' },
      { name: 'system_prompt', type: 'text' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'faqs',
    name: 'faqs',
    scope: 'shared',
    appearAt: 0.4,
    x: 0, y: 36,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'question', type: 'text' },
      { name: 'answer', type: 'text' },
      { name: 'active', type: 'bool' },
      { name: 'created_by', type: 'text' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'documents',
    name: 'documents',
    scope: 'shared',
    appearAt: 0.4,
    x: 75, y: 36,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'filename', type: 'text' },
      { name: 'file_url', type: 'text' },
      { name: 'file_type', type: 'text' },
      { name: 'size_bytes', type: 'int' },
      { name: 'uploaded_by', type: 'text' },
      { name: 'uploaded_at', type: 'timestamp' },
    ],
  },
  {
    id: 'faq_ai_models',
    name: 'faq_ai_models',
    scope: 'junction',
    appearAt: 0.8,
    x: 22, y: 22,
    columns: [
      { name: 'faq_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'document_ai_models',
    name: 'document_ai_models',
    scope: 'junction',
    appearAt: 0.8,
    x: 55, y: 22,
    columns: [
      { name: 'document_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'audio_transcripts',
    name: 'audio_transcripts',
    scope: 'audio',
    appearAt: 1.2,
    x: 55, y: 70,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'audio_url', type: 'text' },
      { name: 'transcript_text', type: 'text' },
      { name: 'summary', type: 'text' },
      { name: 'agent_id', type: 'uuid' },
      { name: 'client_id', type: 'uuid' },
      { name: 'duration_seconds', type: 'int' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'audio_gradings',
    name: 'audio_gradings',
    scope: 'audio',
    appearAt: 1.2,
    x: 30, y: 70,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'transcript_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
      { name: 'grade', type: 'numeric' },
      { name: 'explanation', type: 'text' },
      { name: 'reviewed', type: 'bool' },
      { name: 'reviewed_by', type: 'text' },
      { name: 'reviewed_at', type: 'timestamp' },
      { name: 'helpdesk_comment', type: 'text' },
    ],
  },
  {
    id: 'audio_grading_faq_uses',
    name: 'audio_grading_faq_uses',
    scope: 'junction',
    appearAt: 1.6,
    x: 5, y: 78,
    columns: [
      { name: 'grading_id', type: 'uuid', fk: true },
      { name: 'faq_id', type: 'uuid', fk: true },
    ],
  },
]

const RELATIONS: { from: string; to: string; delay: number }[] = [
  { from: 'faq_ai_models', to: 'ai_models', delay: 0.9 },
  { from: 'faq_ai_models', to: 'faqs', delay: 0.95 },
  { from: 'document_ai_models', to: 'ai_models', delay: 1.0 },
  { from: 'document_ai_models', to: 'documents', delay: 1.05 },
  { from: 'audio_gradings', to: 'audio_transcripts', delay: 1.3 },
  { from: 'audio_gradings', to: 'ai_models', delay: 1.35 },
  { from: 'audio_grading_faq_uses', to: 'audio_gradings', delay: 1.7 },
  { from: 'audio_grading_faq_uses', to: 'faqs', delay: 1.75 },
]

export default function Stage2DbSchema({ onReady }: StageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 1000, h: 600 })

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const r = containerRef.current.getBoundingClientRect()
        setSize({ w: r.width, h: r.height })
      }
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const t = setTimeout(() => onReady(true), 2200)
    return () => clearTimeout(t)
  }, [onReady])

  const tableCenters: Record<string, { x: number; y: number }> = {}
  TABLES.forEach((t) => {
    const cardW = t.scope === 'junction' ? 180 : 220
    const cardH = 40 + t.columns.length * 22
    tableCenters[t.id] = {
      x: (t.x / 100) * size.w + cardW / 2,
      y: (t.y / 100) * size.h + cardH / 2,
    }
  })

  return (
    <StageShell
      title="Cum arată baza de date"
      caption="Tabelele și relațiile. FAQ și documente sunt comune mai multor AI-uri."
    >
      <div ref={containerRef} className="relative flex-1 w-full min-h-0">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${size.w} ${size.h}`}>
          {RELATIONS.map((rel, i) => {
            const a = tableCenters[rel.from]
            const b = tableCenters[rel.to]
            if (!a || !b) return null
            return (
              <motion.line
                key={i}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke="#2E6E9E" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ delay: rel.delay, duration: 0.5 }}
              />
            )
          })}
        </svg>

        {TABLES.map((t) => (
          <TableCard key={t.id} table={t} />
        ))}
      </div>
    </StageShell>
  )
}

function TableCard({ table }: { table: Table }) {
  const accent =
    table.scope === 'shared' ? '#2E6E9E' : table.scope === 'audio' ? '#66A80F' : '#9CB0C2'
  const width = table.scope === 'junction' ? 180 : 220

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: table.appearAt, type: 'spring', stiffness: 220, damping: 22 }}
      style={{
        left: `${table.x}%`,
        top: `${table.y}%`,
        width,
        borderColor: accent,
      }}
      className="absolute rounded-card bg-surface-elevated/90 border backdrop-blur shadow-lg"
    >
      <div
        className="px-3 py-1.5 text-mono text-xs font-semibold rounded-t-card"
        style={{ backgroundColor: `${accent}22`, color: accent }}
      >
        {table.name}
      </div>
      <div className="px-3 py-2 flex flex-col gap-0.5">
        {table.columns.map((c) => (
          <div key={c.name} className="flex items-center gap-1.5 text-[11px] font-mono">
            {c.pk ? (
              <Key size={10} className="text-brand-green shrink-0" />
            ) : c.fk ? (
              <LinkIcon size={10} className="text-brand-blue shrink-0" />
            ) : (
              <span className="w-2.5 shrink-0" />
            )}
            <span className="text-text-primary">{c.name}</span>
            <span className="text-text-dim ml-auto">{c.type}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
