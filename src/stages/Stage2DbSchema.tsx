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
  poly?: boolean
}

interface Table {
  id: string
  name: string
  scope: 'shared' | 'audio' | 'broker' | 'junction'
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
    x: 39, y: 0,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'code', type: 'text' },
      { name: 'name', type: 'text' },
      { name: 'system_prompt', type: 'text' },
    ],
  },
  {
    id: 'xref_question_ai_models',
    name: 'xref_question_ai_models',
    scope: 'junction',
    appearAt: 0.8,
    x: 22, y: 16,
    columns: [
      { name: 'question_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'xref_document_ai_models',
    name: 'xref_document_ai_models',
    scope: 'junction',
    appearAt: 0.8,
    x: 56, y: 16,
    columns: [
      { name: 'document_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'questions',
    name: 'questions',
    scope: 'shared',
    appearAt: 0.4,
    x: 0, y: 26,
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
    x: 78, y: 26,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'filename', type: 'text' },
      { name: 'file_url', type: 'text' },
      { name: 'uploaded_by', type: 'text' },
      { name: 'uploaded_at', type: 'timestamp' },
    ],
  },
  {
    id: 'audio_transcripts',
    name: 'audio_transcripts',
    scope: 'audio',
    appearAt: 1.2,
    x: 0, y: 50,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'audio_url', type: 'text' },
      { name: 'transcript_text', type: 'text' },
      { name: 'agent_id', type: 'uuid' },
      { name: 'client_id', type: 'uuid' },
      { name: 'duration_seconds', type: 'int' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'broker_conversations',
    name: 'broker_conversations',
    scope: 'broker',
    appearAt: 1.2,
    x: 78, y: 50,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
      { name: 'client_id', type: 'uuid' },
      { name: 'started_at', type: 'timestamp' },
    ],
  },
  {
    id: 'gradings',
    name: 'gradings',
    scope: 'shared',
    appearAt: 1.6,
    x: 36, y: 48,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
      { name: 'target_type', type: 'text', poly: true },
      { name: 'target_id', type: 'uuid', poly: true },
      { name: 'grade', type: 'numeric' },
      { name: 'summary', type: 'text' },
      { name: 'explanation', type: 'text' },
      { name: 'reviewed', type: 'bool' },
      { name: 'reviewed_by', type: 'text' },
      { name: 'reviewer_comment', type: 'text' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'xref_grading_questions',
    name: 'xref_grading_questions',
    scope: 'junction',
    appearAt: 2.0,
    x: 16, y: 86,
    columns: [
      { name: 'grading_id', type: 'uuid', fk: true },
      { name: 'question_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'xref_grading_documents',
    name: 'xref_grading_documents',
    scope: 'junction',
    appearAt: 2.0,
    x: 42, y: 90,
    columns: [
      { name: 'grading_id', type: 'uuid', fk: true },
      { name: 'document_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'broker_messages',
    name: 'broker_messages',
    scope: 'broker',
    appearAt: 2.0,
    x: 78, y: 78,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'conversation_id', type: 'uuid', fk: true },
      { name: 'role', type: 'text' },
      { name: 'content', type: 'text' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
]

interface Relation {
  from: string
  to: string
  delay: number
  poly?: boolean
}

const RELATIONS: Relation[] = [
  { from: 'xref_question_ai_models', to: 'ai_models', delay: 0.9 },
  { from: 'xref_question_ai_models', to: 'questions', delay: 0.95 },
  { from: 'xref_document_ai_models', to: 'ai_models', delay: 1.0 },
  { from: 'xref_document_ai_models', to: 'documents', delay: 1.05 },
  { from: 'broker_conversations', to: 'ai_models', delay: 1.3 },
  { from: 'gradings', to: 'ai_models', delay: 1.7 },
  { from: 'gradings', to: 'audio_transcripts', delay: 1.8, poly: true },
  { from: 'gradings', to: 'broker_conversations', delay: 1.85, poly: true },
  { from: 'xref_grading_questions', to: 'gradings', delay: 2.1 },
  { from: 'xref_grading_questions', to: 'questions', delay: 2.15 },
  { from: 'xref_grading_documents', to: 'gradings', delay: 2.2 },
  { from: 'xref_grading_documents', to: 'documents', delay: 2.25 },
  { from: 'broker_messages', to: 'broker_conversations', delay: 2.1 },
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
    const t = setTimeout(() => onReady(true), 2800)
    return () => clearTimeout(t)
  }, [onReady])

  const tableCenters: Record<string, { x: number; y: number }> = {}
  TABLES.forEach((t) => {
    const cardW = t.scope === 'junction' ? 190 : 220
    const cardH = 40 + t.columns.length * 22
    tableCenters[t.id] = {
      x: (t.x / 100) * size.w + cardW / 2,
      y: (t.y / 100) * size.h + cardH / 2,
    }
  })

  return (
    <StageShell
      title="Cum arată baza de date"
      caption="Gradings e generic, orice AI primește note de la un reviewer. Questions și documente sunt comune."
    >
      <div ref={containerRef} className="relative flex-1 w-full min-h-0">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${size.w} ${size.h}`}>
          {RELATIONS.map((rel, i) => {
            const a = tableCenters[rel.from]
            const b = tableCenters[rel.to]
            if (!a || !b) return null
            const stroke = rel.poly ? '#F1A23C' : '#2E6E9E'
            return (
              <motion.line
                key={i}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={stroke}
                strokeWidth="1.5"
                strokeOpacity={rel.poly ? 0.7 : 0.5}
                strokeDasharray={rel.poly ? '6 3' : '4 4'}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: rel.poly ? 0.75 : 0.6 }}
                transition={{ delay: rel.delay, duration: 0.5 }}
              />
            )
          })}
        </svg>

        <Legend />

        {TABLES.map((t) => (
          <TableCard key={t.id} table={t} />
        ))}
      </div>
    </StageShell>
  )
}

function Legend() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.4 }}
      className="absolute right-2 top-0 flex flex-col gap-1.5 text-[11px] z-10 bg-surface-elevated/80 border border-border rounded-card px-3 py-2 backdrop-blur"
    >
      <LegendRow color="#2E6E9E" label="comun (broker + audio)" />
      <LegendRow color="#66A80F" label="audio AI" />
      <LegendRow color="#9C5FD0" label="broker AI" />
      <LegendRow color="#9CB0C2" label="xref (many to many)" />
      <div className="border-t border-border my-0.5" />
      <LegendRow color="#F1A23C" label="FK polimorfic" dashed />
    </motion.div>
  )
}

function LegendRow({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="w-3 h-3 rounded-sm"
        style={{
          backgroundColor: dashed ? 'transparent' : color,
          border: `1.5px ${dashed ? 'dashed' : 'solid'} ${color}`,
        }}
      />
      <span className="text-text-muted">{label}</span>
    </div>
  )
}

function scopeColor(scope: Table['scope']): string {
  switch (scope) {
    case 'shared': return '#2E6E9E'
    case 'audio': return '#66A80F'
    case 'broker': return '#9C5FD0'
    case 'junction': return '#9CB0C2'
  }
}

function TableCard({ table }: { table: Table }) {
  const accent = scopeColor(table.scope)
  const width = table.scope === 'junction' ? 190 : 220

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
            ) : c.fk || c.poly ? (
              <LinkIcon
                size={10}
                className="shrink-0"
                style={{ color: c.poly ? '#F1A23C' : '#2E6E9E' }}
              />
            ) : (
              <span className="w-2.5 shrink-0" />
            )}
            <span className={c.poly ? 'text-warn' : 'text-text-primary'}>{c.name}</span>
            <span className="text-text-dim ml-auto">{c.type}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
