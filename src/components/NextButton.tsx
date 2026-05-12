import { motion } from 'motion/react'
import { ChevronRight, ChevronLeft, RotateCcw } from 'lucide-react'

interface Props {
  onClick: () => void
  onBack?: () => void
  onRestart?: () => void
  disabled: boolean
  hintWhenDisabled?: string
  label?: string
  isLast?: boolean
}

export default function NextButton({
  onClick,
  onBack,
  onRestart,
  disabled,
  hintWhenDisabled,
  label = 'Mai departe',
  isLast = false,
}: Props) {
  return (
    <div className="relative z-20 flex items-center justify-between gap-4 px-12 py-5 border-t border-border bg-surface/60 backdrop-blur">
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-pill border border-border text-text-muted hover:text-text-primary hover:border-border-bright transition-colors text-sm"
          >
            <ChevronLeft size={16} />
            Înapoi
          </button>
        )}
        {onRestart && (
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-4 py-2 rounded-pill border border-border text-text-dim hover:text-text-muted transition-colors text-sm"
          >
            <RotateCcw size={14} />
            De la început
          </button>
        )}
      </div>
      <div className="flex items-center gap-4">
        {disabled && hintWhenDisabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-text-dim text-sm italic"
          >
            {hintWhenDisabled}
          </motion.div>
        )}
        <motion.button
          onClick={onClick}
          disabled={disabled}
          whileHover={!disabled ? { scale: 1.03 } : undefined}
          whileTap={!disabled ? { scale: 0.97 } : undefined}
          className={
            'flex items-center gap-2 px-6 py-2.5 rounded-pill font-medium text-sm transition-all ' +
            (disabled
              ? 'bg-surface-elevated text-text-dim cursor-not-allowed border border-border'
              : 'bg-brand-green text-surface glow-green')
          }
        >
          {label}
          {!isLast && <ChevronRight size={16} />}
        </motion.button>
      </div>
    </div>
  )
}
