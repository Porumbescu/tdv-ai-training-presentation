import { useEffect } from 'react'
import StageShell from '../components/StageShell'
import type { StageProps } from './Stage0Architecture'

export default function Stage1IntranetMockup({ onReady }: StageProps) {
  useEffect(() => {
    onReady(true)
  }, [onReady])
  return (
    <StageShell
      title="AI Training în intranet"
      caption="Apasă pe taburi ca să vezi fiecare secțiune. Audio AI e exemplul principal, Broker AI e schițat."
    >
      <div className="flex-1 flex items-center justify-center text-text-muted">
        (placeholder · mockup-ul vine în Task 16)
      </div>
    </StageShell>
  )
}
