import { motion } from 'motion/react'
import { transitions } from '../lib/motion'

interface Props {
  children: React.ReactNode
  title: string
  caption?: string
}

export default function StageShell({ children, title, caption }: Props) {
  return (
    <motion.section
      className="relative flex-1 flex flex-col px-12 py-10 z-10 min-h-0"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={transitions.smooth}
    >
      <header className="mb-8">
        <h1 className="text-4xl font-semibold tracking-tight text-text-primary">{title}</h1>
        {caption && <p className="mt-2.5 text-text-muted text-lg max-w-2xl">{caption}</p>}
      </header>
      <div className="flex-1 flex min-h-0">{children}</div>
    </motion.section>
  )
}
