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

type Scope = 'shared' | 'audio' | 'broker' | 'junction'

interface Table {
  id: string
  name: string
  scope: Scope
  columns: Column[]
  x: number
  y: number
  appearAt: number
}

const HEADER_H = 30
const ROW_H = 16
const CARD_W_PX = 220
const JUNCTION_W_PX = 190
const STRAIGHT_THRESHOLD = 15

const TABLES: Table[] = [
  {
    id: 'ai_models',
    name: 'ai_models',
    scope: 'shared',
    appearAt: 0,
    x: 44, y: 1,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'code', type: 'text' },
      { name: 'name', type: 'text' },
      { name: 'system_prompt', type: 'text' },
    ],
  },
  {
    id: 'question_ai_models_xref',
    name: 'question_ai_models_xref',
    scope: 'junction',
    appearAt: 0.8,
    x: 22, y: 17,
    columns: [
      { name: 'question_id', type: 'uuid', fk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'document_ai_models_xref',
    name: 'document_ai_models_xref',
    scope: 'junction',
    appearAt: 0.8,
    x: 66, y: 17,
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
    x: 4, y: 29,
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
    x: 82, y: 29,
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
    x: 2, y: 50,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'department', type: 'text' },
      { name: 'source_path', type: 'text' },
      { name: 'source_filename', type: 'text' },
      { name: 'call_started_at', type: 'timestamp' },
      { name: 'caller_phone_e164', type: 'text' },
      { name: 'audio_url', type: 'text' },
      { name: 'transcript_text', type: 'text' },
      { name: 'agent_id', type: 'uuid' },
      { name: 'client_id', type: 'uuid' },
      { name: 'duration_seconds', type: 'int' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'audio_processing_jobs',
    name: 'audio_processing_jobs',
    scope: 'audio',
    appearAt: 1.4,
    x: 22, y: 50,
    columns: [
      { name: 'transcript_id', type: 'uuid', pk: true, fk: true },
      { name: 'status', type: 'text' },
      { name: 'blob_path', type: 'text' },
      { name: 'transcript_blob_path', type: 'text' },
      { name: 'transcription_job_id', type: 'text' },
      { name: 'attempts', type: 'int' },
      { name: 'last_error', type: 'text' },
      { name: 'updated_at', type: 'timestamp' },
    ],
  },
  {
    id: 'broker_conversations',
    name: 'broker_conversations',
    scope: 'broker',
    appearAt: 1.2,
    x: 82, y: 50,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
      { name: 'client_id', type: 'uuid' },
      { name: 'started_at', type: 'timestamp' },
    ],
  },
  {
    id: 'ratings',
    name: 'ratings',
    scope: 'shared',
    appearAt: 1.6,
    x: 44, y: 44,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'ai_model_id', type: 'uuid', fk: true },
      { name: 'target_type', type: 'rating_target', poly: true },
      { name: 'target_id', type: 'uuid', poly: true },
      { name: 'category', type: 'text' },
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
    id: 'broker_messages',
    name: 'broker_messages',
    scope: 'broker',
    appearAt: 2.0,
    x: 82, y: 68,
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'conversation_id', type: 'uuid', fk: true },
      { name: 'role', type: 'text' },
      { name: 'content', type: 'text' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    id: 'rating_questions_xref',
    name: 'rating_questions_xref',
    scope: 'junction',
    appearAt: 2.0,
    x: 26, y: 86,
    columns: [
      { name: 'rating_id', type: 'uuid', fk: true },
      { name: 'question_id', type: 'uuid', fk: true },
    ],
  },
  {
    id: 'rating_documents_xref',
    name: 'rating_documents_xref',
    scope: 'junction',
    appearAt: 2.0,
    x: 54, y: 86,
    columns: [
      { name: 'rating_id', type: 'uuid', fk: true },
      { name: 'document_id', type: 'uuid', fk: true },
    ],
  },
]

interface Relation {
  from: string
  to: string
  delay: number
  poly?: boolean
  bias?: 'h' | 'v'
  fromCol?: string
  toCol?: string
}

const RELATIONS: Relation[] = [
  { from: 'question_ai_models_xref', to: 'ai_models', delay: 0.95, bias: 'v' },
  { from: 'question_ai_models_xref', to: 'questions', delay: 1.0, bias: 'v' },
  { from: 'document_ai_models_xref', to: 'ai_models', delay: 1.05, bias: 'v' },
  { from: 'document_ai_models_xref', to: 'documents', delay: 1.1, bias: 'v' },

  { from: 'ratings', to: 'ai_models', delay: 1.5, bias: 'v' },

  { from: 'ratings', to: 'audio_transcripts', delay: 1.7, poly: true, bias: 'h', fromCol: 'target_id', toCol: 'id' },
  { from: 'ratings', to: 'broker_conversations', delay: 1.75, poly: true, bias: 'h', fromCol: 'target_id', toCol: 'id' },

  { from: 'rating_questions_xref', to: 'ratings', delay: 2.1, bias: 'v' },
  { from: 'rating_documents_xref', to: 'ratings', delay: 2.15, bias: 'v' },

  { from: 'rating_questions_xref', to: 'questions', delay: 2.2, bias: 'h' },
  { from: 'rating_documents_xref', to: 'documents', delay: 2.25, bias: 'h' },

  { from: 'broker_messages', to: 'broker_conversations', delay: 2.0, bias: 'v' },

  { from: 'audio_processing_jobs', to: 'audio_transcripts', delay: 1.5, bias: 'h', fromCol: 'transcript_id', toCol: 'id' },
]

interface Rect {
  x: number; y: number; w: number; h: number
  cx: number; cy: number
}

function getRect(t: Table, size: { w: number; h: number }): Rect {
  const w = t.scope === 'junction' ? JUNCTION_W_PX : CARD_W_PX
  const h = HEADER_H + t.columns.length * ROW_H
  const x = (t.x / 100) * size.w
  const y = (t.y / 100) * size.h
  return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 }
}

function columnY(table: Table, colName: string): number | undefined {
  const idx = table.columns.findIndex((c) => c.name === colName)
  if (idx === -1) return undefined
  return HEADER_H + idx * ROW_H + ROW_H / 2
}

interface PathOpts {
  bias?: 'h' | 'v'
  aYOff?: number
  bYOff?: number
}

function buildPath(a: Rect, b: Rect, opts: PathOpts): string {
  const aY = opts.aYOff !== undefined ? a.y + opts.aYOff : a.cy
  const bY = opts.bYOff !== undefined ? b.y + opts.bYOff : b.cy
  const dx = b.cx - a.cx
  const axis: 'h' | 'v' = opts.bias ?? (Math.abs(dx) >= Math.abs(bY - aY) ? 'h' : 'v')

  if (axis === 'h') {
    const aX = dx > 0 ? a.x + a.w : a.x
    const bX = dx > 0 ? b.x : b.x + b.w
    if (Math.abs(aY - bY) < STRAIGHT_THRESHOLD) {
      const y = (aY + bY) / 2
      return `M ${aX},${y} L ${bX},${y}`
    }
    const midX = (aX + bX) / 2
    return `M ${aX},${aY} L ${midX},${aY} L ${midX},${bY} L ${bX},${bY}`
  }

  const dyEdge = b.cy - a.cy
  const aEdgeY = dyEdge > 0 ? a.y + a.h : a.y
  const bEdgeY = dyEdge > 0 ? b.y : b.y + b.h
  if (Math.abs(a.cx - b.cx) < 6) {
    return `M ${a.cx},${aEdgeY} L ${a.cx},${bEdgeY}`
  }
  const midY = (aEdgeY + bEdgeY) / 2
  return `M ${a.cx},${aEdgeY} L ${a.cx},${midY} L ${b.cx},${midY} L ${b.cx},${bEdgeY}`
}

function scopeColor(scope: Scope): string {
  switch (scope) {
    case 'shared': return '#2E6E9E'
    case 'audio': return '#66A80F'
    case 'broker': return '#9C5FD0'
    case 'junction': return '#9CB0C2'
  }
}

function relationColor(rel: Relation): string {
  if (rel.poly) return '#F1A23C'
  const a = TABLES.find((t) => t.id === rel.from)!
  const b = TABLES.find((t) => t.id === rel.to)!
  const specific = [a.scope, b.scope].find((s) => s === 'audio' || s === 'broker')
  if (specific === 'audio') return '#66A80F'
  if (specific === 'broker') return '#9C5FD0'
  return '#5B8FB5'
}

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

  const rects: Record<string, Rect> = {}
  const tablesById: Record<string, Table> = {}
  TABLES.forEach((t) => {
    rects[t.id] = getRect(t, size)
    tablesById[t.id] = t
  })

  return (
    <StageShell
      title="Cum arată baza de date"
      caption="Ratings e generic, orice AI primește note de la un reviewer. Questions și documente sunt comune."
    >
      <div ref={containerRef} className="relative flex-1 w-full min-h-0">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${size.w} ${size.h}`}>
          {RELATIONS.map((rel, i) => {
            const a = rects[rel.from]
            const b = rects[rel.to]
            if (!a || !b) return null
            const aTable = tablesById[rel.from]
            const bTable = tablesById[rel.to]
            const aYOff = rel.fromCol ? columnY(aTable, rel.fromCol) : undefined
            const bYOff = rel.toCol ? columnY(bTable, rel.toCol) : undefined
            const stroke = relationColor(rel)
            const d = buildPath(a, b, { bias: rel.bias, aYOff, bYOff })
            return (
              <motion.path
                key={i}
                d={d}
                fill="none"
                stroke={stroke}
                strokeWidth={rel.poly ? 2 : 1.5}
                strokeOpacity={rel.poly ? 0.85 : 0.6}
                strokeDasharray={rel.poly ? '8 4' : '5 4'}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: rel.delay, duration: 0.6 }}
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

function TableCard({ table }: { table: Table }) {
  const accent = scopeColor(table.scope)
  const width = table.scope === 'junction' ? JUNCTION_W_PX : CARD_W_PX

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
      className="absolute rounded-card bg-surface-elevated/95 border backdrop-blur shadow-lg"
    >
      <div
        className="px-3 py-1.5 text-mono text-[11px] font-semibold rounded-t-card"
        style={{ backgroundColor: `${accent}22`, color: accent, height: HEADER_H }}
      >
        {table.name}
      </div>
      <div className="px-3 py-1 flex flex-col">
        {table.columns.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-1.5 text-[11px] font-mono"
            style={{ height: ROW_H }}
          >
            {c.pk ? (
              <Key size={10} className="text-brand-green shrink-0" />
            ) : c.fk || c.poly ? (
              <LinkIcon
                size={10}
                className="shrink-0"
                style={{ color: c.poly ? '#F1A23C' : '#5B8FB5' }}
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
