import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Key, Link as LinkIcon, Database } from 'lucide-react'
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
type DbId = 'audio' | 'chat'

interface Table {
  id: string
  name: string
  scope: Scope
  db: DbId
  columns: Column[]
  x: number   // % within the DB container
  y: number
  appearAt: number
}

const HEADER_H = 24
const ROW_H = 13
const CARD_W_PX = 165
const JUNCTION_W_PX = 145
const STRAIGHT_THRESHOLD = 15

// audio_svc DB tables
const AUDIO_TABLES: Table[] = [
  {
    id: 'audio.ai_models', name: 'ai_models', scope: 'shared', db: 'audio',
    appearAt: 0, x: 35, y: 1,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'code', type: 'varchar(32)' },
      { name: 'name', type: 'varchar(128)' },
      { name: 'system_prompt', type: 'text' },
    ],
  },
  {
    id: 'audio.question_ai_models_xref', name: 'question_ai_models_xref', scope: 'junction', db: 'audio',
    appearAt: 0.6, x: 8, y: 15,
    columns: [
      { name: 'question_id', type: 'bigint', fk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'audio.document_ai_models_xref', name: 'document_ai_models_xref', scope: 'junction', db: 'audio',
    appearAt: 0.6, x: 60, y: 15,
    columns: [
      { name: 'document_id', type: 'bigint', fk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'audio.questions', name: 'questions', scope: 'shared', db: 'audio',
    appearAt: 0.3, x: 0, y: 25,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'question', type: 'text' },
      { name: 'answer', type: 'text' },
      { name: 'active', type: 'bool' },
      { name: 'created_by', type: 'varchar(64)' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'audio.documents', name: 'documents', scope: 'shared', db: 'audio',
    appearAt: 0.3, x: 70, y: 25,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'filename', type: 'varchar(256)' },
      { name: 'file_url', type: 'varchar(512)' },
      { name: 'uploaded_by', type: 'varchar(64)' },
      { name: 'uploaded_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'audio.audio_transcripts', name: 'audio_transcripts', scope: 'audio', db: 'audio',
    appearAt: 0.9, x: 0, y: 50,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'department', type: 'varchar(32)' },
      { name: 'source_path', type: 'varchar(512)' },
      { name: 'source_filename', type: 'varchar(256)' },
      { name: 'call_started_at', type: 'timestamptz' },
      { name: 'caller_phone_e164', type: 'varchar(20)' },
      { name: 'audio_url', type: 'varchar(512)' },
      { name: 'transcript_text', type: 'text' },
      { name: 'agent_id', type: 'bigint' },
      { name: 'agent_username', type: 'varchar(64)' },
      { name: 'client_id', type: 'bigint' },
      { name: 'duration_seconds', type: 'int' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'audio.audio_processing_jobs', name: 'audio_processing_jobs', scope: 'audio', db: 'audio',
    appearAt: 1.1, x: 70, y: 50,
    columns: [
      { name: 'transcript_id', type: 'bigint', pk: true, fk: true },
      { name: 'status', type: 'varchar(32)' },
      { name: 'blob_path', type: 'varchar(512)' },
      { name: 'transcript_blob_path', type: 'varchar(512)' },
      { name: 'transcription_job_id', type: 'varchar(256)' },
      { name: 'attempts', type: 'int' },
      { name: 'last_error', type: 'text' },
      { name: 'next_retry_at', type: 'timestamptz' },
      { name: 'updated_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'audio.ratings', name: 'ratings', scope: 'shared', db: 'audio',
    appearAt: 1.3, x: 35, y: 46,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
      { name: 'target_type', type: "varchar(32)", poly: true },
      { name: 'target_id', type: 'bigint', poly: true },
      { name: 'category', type: 'varchar(32)' },
      { name: 'grade', type: 'numeric(3,2)' },
      { name: 'summary', type: 'text' },
      { name: 'explanation', type: 'text' },
      { name: 'prompt_version', type: 'varchar(32)' },
      { name: 'model', type: 'varchar(64)' },
      { name: 'reviewed', type: 'bool' },
      { name: 'reviewed_by', type: 'varchar(64)' },
      { name: 'reviewer_comment', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'audio.rating_questions_xref', name: 'rating_questions_xref', scope: 'junction', db: 'audio',
    appearAt: 1.6, x: 8, y: 88,
    columns: [
      { name: 'rating_id', type: 'bigint', fk: true },
      { name: 'question_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'audio.rating_documents_xref', name: 'rating_documents_xref', scope: 'junction', db: 'audio',
    appearAt: 1.6, x: 60, y: 88,
    columns: [
      { name: 'rating_id', type: 'bigint', fk: true },
      { name: 'document_id', type: 'bigint', fk: true },
    ],
  },
]

// chat_svc DB tables
const CHAT_TABLES: Table[] = [
  {
    id: 'chat.ai_models', name: 'ai_models', scope: 'shared', db: 'chat',
    appearAt: 0.1, x: 35, y: 1,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'code', type: 'varchar(32)' },
      { name: 'name', type: 'varchar(128)' },
      { name: 'system_prompt', type: 'text' },
    ],
  },
  {
    id: 'chat.question_ai_models_xref', name: 'question_ai_models_xref', scope: 'junction', db: 'chat',
    appearAt: 0.7, x: 8, y: 15,
    columns: [
      { name: 'question_id', type: 'bigint', fk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'chat.document_ai_models_xref', name: 'document_ai_models_xref', scope: 'junction', db: 'chat',
    appearAt: 0.7, x: 60, y: 15,
    columns: [
      { name: 'document_id', type: 'bigint', fk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'chat.questions', name: 'questions', scope: 'shared', db: 'chat',
    appearAt: 0.4, x: 0, y: 25,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'question', type: 'text' },
      { name: 'answer', type: 'text' },
      { name: 'active', type: 'bool' },
      { name: 'created_by', type: 'varchar(64)' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'chat.documents', name: 'documents', scope: 'shared', db: 'chat',
    appearAt: 0.4, x: 70, y: 25,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'filename', type: 'varchar(256)' },
      { name: 'file_url', type: 'varchar(512)' },
      { name: 'uploaded_by', type: 'varchar(64)' },
      { name: 'uploaded_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'chat.broker_conversations', name: 'broker_conversations', scope: 'broker', db: 'chat',
    appearAt: 1.0, x: 0, y: 50,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
      { name: 'client_id', type: 'bigint' },
      { name: 'session_id', type: 'varchar(128)' },
      { name: 'started_at', type: 'timestamptz' },
      { name: 'ended_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'chat.broker_messages', name: 'broker_messages', scope: 'broker', db: 'chat',
    appearAt: 1.2, x: 70, y: 50,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'conversation_id', type: 'bigint', fk: true },
      { name: 'role', type: 'varchar(16)' },
      { name: 'content', type: 'text' },
      { name: 'tool_calls', type: 'jsonb' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'chat.ratings', name: 'ratings', scope: 'shared', db: 'chat',
    appearAt: 1.4, x: 35, y: 46,
    columns: [
      { name: 'id', type: 'bigserial', pk: true },
      { name: 'ai_model_id', type: 'bigint', fk: true },
      { name: 'target_type', type: 'varchar(32)', poly: true },
      { name: 'target_id', type: 'bigint', poly: true },
      { name: 'category', type: 'varchar(32)' },
      { name: 'grade', type: 'numeric(3,2)' },
      { name: 'summary', type: 'text' },
      { name: 'explanation', type: 'text' },
      { name: 'prompt_version', type: 'varchar(32)' },
      { name: 'model', type: 'varchar(64)' },
      { name: 'reviewed', type: 'bool' },
      { name: 'reviewed_by', type: 'varchar(64)' },
      { name: 'reviewer_comment', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    id: 'chat.rating_questions_xref', name: 'rating_questions_xref', scope: 'junction', db: 'chat',
    appearAt: 1.7, x: 8, y: 88,
    columns: [
      { name: 'rating_id', type: 'bigint', fk: true },
      { name: 'question_id', type: 'bigint', fk: true },
    ],
  },
  {
    id: 'chat.rating_documents_xref', name: 'rating_documents_xref', scope: 'junction', db: 'chat',
    appearAt: 1.7, x: 60, y: 88,
    columns: [
      { name: 'rating_id', type: 'bigint', fk: true },
      { name: 'document_id', type: 'bigint', fk: true },
    ],
  },
]

const ALL_TABLES = [...AUDIO_TABLES, ...CHAT_TABLES]

interface Relation {
  from: string
  to: string
  delay: number
  poly?: boolean
  bias?: 'h' | 'v'
  fromCol?: string
  toCol?: string
}

// Both DBs have the same relation pattern. We define them once per DB.
function relationsFor(db: DbId, baseDelay: number, polyTarget: string): Relation[] {
  const p = (name: string) => `${db}.${name}`
  return [
    { from: p('question_ai_models_xref'), to: p('ai_models'), delay: baseDelay + 0.05, bias: 'v' },
    { from: p('question_ai_models_xref'), to: p('questions'), delay: baseDelay + 0.1, bias: 'v' },
    { from: p('document_ai_models_xref'), to: p('ai_models'), delay: baseDelay + 0.15, bias: 'v' },
    { from: p('document_ai_models_xref'), to: p('documents'), delay: baseDelay + 0.2, bias: 'v' },
    { from: p('ratings'), to: p('ai_models'), delay: baseDelay + 0.4, bias: 'v' },
    { from: p('ratings'), to: p(polyTarget), delay: baseDelay + 0.5, poly: true, bias: 'h', fromCol: 'target_id', toCol: 'id' },
    { from: p('rating_questions_xref'), to: p('ratings'), delay: baseDelay + 0.7, bias: 'v' },
    { from: p('rating_questions_xref'), to: p('questions'), delay: baseDelay + 0.75, bias: 'h' },
    { from: p('rating_documents_xref'), to: p('ratings'), delay: baseDelay + 0.8, bias: 'v' },
    { from: p('rating_documents_xref'), to: p('documents'), delay: baseDelay + 0.85, bias: 'h' },
  ]
}

const AUDIO_EXTRA_REL: Relation[] = [
  { from: 'audio.audio_processing_jobs', to: 'audio.audio_transcripts', delay: 1.3, bias: 'h', fromCol: 'transcript_id', toCol: 'id' },
]

const CHAT_EXTRA_REL: Relation[] = [
  { from: 'chat.broker_messages', to: 'chat.broker_conversations', delay: 1.4, bias: 'h', fromCol: 'conversation_id', toCol: 'id' },
  { from: 'chat.broker_conversations', to: 'chat.ai_models', delay: 1.3, bias: 'v' },
]

const ALL_RELATIONS = [
  ...relationsFor('audio', 1.6, 'audio_transcripts'),
  ...relationsFor('chat', 1.7, 'broker_conversations'),
  ...AUDIO_EXTRA_REL,
  ...CHAT_EXTRA_REL,
]

interface Rect {
  x: number; y: number; w: number; h: number
  cx: number; cy: number
}

// DB container x offsets, in % of the full stage
const DB_X = { audio: 0, chat: 51 }
const DB_W = 49 // each DB occupies this much horizontal % of the stage

function getRect(t: Table, size: { w: number; h: number }): Rect {
  const w = t.scope === 'junction' ? JUNCTION_W_PX : CARD_W_PX
  const h = HEADER_H + t.columns.length * ROW_H
  // table.x is relative to its DB container (0-100); convert to absolute %
  const absXPct = DB_X[t.db] + (t.x / 100) * DB_W
  const x = (absXPct / 100) * size.w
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
  const a = ALL_TABLES.find((t) => t.id === rel.from)!
  const b = ALL_TABLES.find((t) => t.id === rel.to)!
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
    const t = setTimeout(() => onReady(true), 3000)
    return () => clearTimeout(t)
  }, [onReady])

  const rects: Record<string, Rect> = {}
  const tablesById: Record<string, Table> = {}
  ALL_TABLES.forEach((t) => {
    rects[t.id] = getRect(t, size)
    tablesById[t.id] = t
  })

  return (
    <StageShell
      title="Schema finală — pe servicii"
      caption="Două baze de date paralele, stil Postgres (bigserial, timestamptz). Tabelele comune au DDL identic, copii separate per serviciu."
    >
      <div ref={containerRef} className="relative flex-1 w-full min-h-0">
        {/* Vertical divider between DBs */}
        <div
          className="absolute top-0 bottom-0 border-l border-dashed border-border-bright/40"
          style={{ left: `${DB_X.chat - 1}%` }}
        />

        {/* DB labels */}
        <DbLabel x={0} db="audio" service="audio_svc" name="tradeville_audio" color="#66A80F" />
        <DbLabel x={DB_X.chat} db="chat" service="chat_svc" name="tradeville_chat" color="#9C5FD0" />

        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${size.w} ${size.h}`}>
          {ALL_RELATIONS.map((rel, i) => {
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
                strokeWidth={rel.poly ? 1.6 : 1.2}
                strokeOpacity={rel.poly ? 0.85 : 0.45}
                strokeDasharray={rel.poly ? '6 3' : '4 3'}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: rel.delay, duration: 0.5 }}
              />
            )
          })}
        </svg>

        <Legend />

        {ALL_TABLES.map((t) => (
          <TableCard key={t.id} table={t} />
        ))}
      </div>
    </StageShell>
  )
}

function DbLabel({ x, db, service, name, color }: { x: number; db: DbId; service: string; name: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: db === 'audio' ? 0 : 0.1, duration: 0.4 }}
      className="absolute top-0 z-10 flex flex-col gap-0.5"
      style={{ left: `${x + 1}%` }}
    >
      <div className="flex items-center gap-2">
        <Database size={14} style={{ color }} />
        <span className="text-mono text-[11px] font-semibold" style={{ color }}>
          {service}
        </span>
      </div>
      <div className="text-mono text-[10px] text-text-dim ml-5">{name}</div>
    </motion.div>
  )
}

function Legend() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.6, duration: 0.4 }}
      className="absolute right-2 bottom-1 flex flex-col gap-1 text-[10px] z-10 bg-surface-elevated/85 border border-border rounded-card px-2.5 py-1.5 backdrop-blur"
    >
      <LegendRow color="#2E6E9E" label="shared DDL" />
      <LegendRow color="#66A80F" label="audio_svc only" />
      <LegendRow color="#9C5FD0" label="chat_svc only" />
      <LegendRow color="#9CB0C2" label="xref" />
      <div className="border-t border-border my-0.5" />
      <LegendRow color="#F1A23C" label="poly FK" dashed />
    </motion.div>
  )
}

function LegendRow({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="w-2.5 h-2.5 rounded-sm"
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
  const absXPct = DB_X[table.db] + (table.x / 100) * DB_W

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: table.appearAt, type: 'spring', stiffness: 220, damping: 22 }}
      style={{
        left: `${absXPct}%`,
        top: `${table.y}%`,
        width,
        borderColor: accent,
      }}
      className="absolute rounded-card bg-surface-elevated/95 border backdrop-blur shadow-lg"
    >
      <div
        className="px-2 py-1 text-mono text-[10px] font-semibold rounded-t-card"
        style={{ backgroundColor: `${accent}22`, color: accent, height: HEADER_H }}
      >
        {table.name}
      </div>
      <div className="px-2 py-0.5 flex flex-col">
        {table.columns.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-1 text-[9.5px] font-mono leading-none"
            style={{ height: ROW_H }}
          >
            {c.pk ? (
              <Key size={8} className="text-brand-green shrink-0" />
            ) : c.fk || c.poly ? (
              <LinkIcon
                size={8}
                className="shrink-0"
                style={{ color: c.poly ? '#F1A23C' : '#5B8FB5' }}
              />
            ) : (
              <span className="w-2 shrink-0" />
            )}
            <span className={c.poly ? 'text-warn' : 'text-text-primary'}>{c.name}</span>
            <span className="text-text-dim ml-auto truncate" style={{ maxWidth: 55 }}>{c.type}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
