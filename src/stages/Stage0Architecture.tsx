import { useEffect } from 'react'
import { motion } from 'motion/react'
import { MessageSquare, Plug, LayoutDashboard, Sparkles } from 'lucide-react'
import StageShell from '../components/StageShell'

export interface StageProps {
  onReady: (ready: boolean) => void
}

const SERVICES = [
  { icon: MessageSquare, code: 'chat_svc', label: 'Apeluri Claude API' },
  { icon: Plug, code: 'mcp_svc', label: 'Conectează news, date financiare' },
  { icon: LayoutDashboard, code: 'intranet', label: 'UI pentru uz intern' },
]

export default function Stage0Architecture({ onReady }: StageProps) {
  useEffect(() => {
    const t = setTimeout(() => onReady(true), 1500)
    return () => clearTimeout(t)
  }, [onReady])

  return (
    <StageShell
      title="Arhitectura serviciilor"
      caption="Trei servicii. Zona nouă de AI training trăiește în intranet."
    >
      <div className="flex-1 flex flex-col items-center justify-center w-full gap-16">
        <div className="grid grid-cols-3 gap-10 w-full max-w-5xl relative">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.code}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 220, damping: 22 }}
                className="rounded-card border border-brand-blue/30 bg-surface-elevated/70 p-6 flex flex-col items-center gap-3 backdrop-blur"
              >
                <div className="w-14 h-14 rounded-card bg-brand-blue/10 border border-brand-blue/40 flex items-center justify-center glow-blue">
                  <Icon size={26} className="text-brand-blue" />
                </div>
                <div className="text-mono text-base text-text-primary">{s.code}</div>
                <div className="text-text-muted text-sm text-center">{s.label}</div>
              </motion.div>
            )
          })}

          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <motion.line
              x1="33.3%" y1="50%" x2="36%" y2="50%"
              stroke="var(--color-brand-blue)" strokeWidth="2" strokeOpacity="0.45"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            />
            <motion.line
              x1="66.6%" y1="50%" x2="69%" y2="50%"
              stroke="var(--color-brand-blue)" strokeWidth="2" strokeOpacity="0.45"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.0, type: 'spring', stiffness: 260, damping: 22 }}
          className="rounded-card border border-brand-green/50 bg-brand-green/10 px-6 py-4 flex items-center gap-3 glow-green"
        >
          <Sparkles size={20} className="text-brand-green" />
          <div className="text-text-primary font-medium">AI Training</div>
          <div className="text-text-muted text-sm">· zona nouă, în intranet</div>
        </motion.div>
      </div>
    </StageShell>
  )
}
