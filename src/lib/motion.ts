import type { Transition, Variants } from 'motion/react'

export const transitions = {
  smooth: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  snappy: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  spring: { type: 'spring', stiffness: 260, damping: 24 },
  springSoft: { type: 'spring', stiffness: 180, damping: 22 },
} satisfies Record<string, Transition>

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.92 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
}
