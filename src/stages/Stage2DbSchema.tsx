import { useEffect } from 'react'
import StageShell from '../components/StageShell'
import type { StageProps } from './Stage0Architecture'

export default function Stage2DbSchema({ onReady }: StageProps) {
  useEffect(() => {
    onReady(true)
  }, [onReady])
  return (
    <StageShell
      title="Cum arată baza de date"
      caption="Tabelele și relațiile. FAQ și documente sunt comune mai multor AI-uri."
    >
      <div className="flex-1 flex items-center justify-center text-text-muted">
        (placeholder · schema vine în Task 17)
      </div>
    </StageShell>
  )
}
