import { motion } from 'motion/react'

interface Props {
  stageNumber: number
  totalStages: number
}

export default function Header({ stageNumber, totalStages }: Props) {
  const progress = stageNumber / totalStages

  return (
    <header className="relative z-20 flex items-center justify-between px-12 py-5 border-b border-border bg-surface/60 backdrop-blur">
      <div className="flex items-center gap-5">
        <Logo />
        <div className="text-text-dim text-mono text-sm">×</div>
        <div className="text-mono text-sm tracking-[0.2em] text-text-muted">AI TRAINING</div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-mono text-sm">
          <span className="text-brand-green">{String(stageNumber).padStart(2, '0')}</span>
          <span className="text-text-dim"> / {String(totalStages).padStart(2, '0')}</span>
        </div>
        <div className="w-56 h-[3px] bg-surface-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full"
            style={{
              background:
                'linear-gradient(90deg, var(--color-brand-blue), var(--color-brand-green))',
            }}
            initial={false}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <div className="flex items-baseline text-2xl font-bold tracking-tight">
      <span className="text-brand-blue">Trade</span>
      <span className="text-brand-green">ville</span>
    </div>
  )
}
