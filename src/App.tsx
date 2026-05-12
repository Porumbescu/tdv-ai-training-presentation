import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Header from './components/Header'
import NextButton from './components/NextButton'
import Stage0Architecture, { type StageProps } from './stages/Stage0Architecture'
import Stage1IntranetMockup from './stages/Stage1IntranetMockup'
import Stage2DbSchema from './stages/Stage2DbSchema'

interface StageDef {
  Component: React.ComponentType<StageProps>
  hint?: string
  label?: string
}

const STAGES: StageDef[] = [
  { Component: Stage0Architecture },
  { Component: Stage1IntranetMockup, hint: 'Apasă pe orice tab ca să explorezi' },
  { Component: Stage2DbSchema, label: 'De la început' },
]

export default function App() {
  const [stageIndex, setStageIndex] = useState(0)
  const [canAdvance, setCanAdvance] = useState(false)

  const stage = STAGES[stageIndex]
  const Current = stage.Component
  const isLast = stageIndex === STAGES.length - 1

  const handleNext = () => {
    if (isLast) {
      setStageIndex(0)
      setCanAdvance(false)
      return
    }
    setStageIndex((i) => i + 1)
    setCanAdvance(false)
  }

  const handleBack = () => {
    if (stageIndex === 0) return
    setStageIndex((i) => i - 1)
    setCanAdvance(true)
  }

  const handleRestart = () => {
    setStageIndex(0)
    setCanAdvance(false)
  }

  return (
    <>
      <Header stageNumber={stageIndex + 1} totalStages={STAGES.length} />
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <Current key={stageIndex} onReady={setCanAdvance} />
        </AnimatePresence>
      </main>
      <NextButton
        onClick={handleNext}
        onBack={stageIndex > 0 ? handleBack : undefined}
        onRestart={!isLast && stageIndex > 0 ? handleRestart : undefined}
        disabled={!canAdvance}
        hintWhenDisabled={stage.hint}
        label={stage.label ?? 'Mai departe'}
        isLast={isLast}
      />
    </>
  )
}
