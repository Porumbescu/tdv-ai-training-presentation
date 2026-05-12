import { useState, useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import StageShell from '../components/StageShell'
import IntranetFrame from '../components/intranet/IntranetFrame'
import TopTabs, { type TopTabId } from '../components/intranet/TopTabs'
import SubTabs from '../components/intranet/SubTabs'
import AudioDashboard from '../components/intranet/AudioDashboard'
import AudioReviewsTable from '../components/intranet/AudioReviewsTable'
import AudioReviewDetail from '../components/intranet/AudioReviewDetail'
import BrokerDashboard from '../components/intranet/BrokerDashboard'
import BrokerConversations from '../components/intranet/BrokerConversations'
import FaqList from '../components/intranet/FaqList'
import DocumentsList from '../components/intranet/DocumentsList'
import StatisticsPanel from '../components/intranet/StatisticsPanel'
import type { StageProps } from './Stage0Architecture'

const AUDIO_TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'reviews', label: 'Review-uri' },
]
const BROKER_TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'conversations', label: 'Conversații' },
]

export default function Stage1IntranetMockup({ onReady }: StageProps) {
  const [top, setTop] = useState<TopTabId>('audio')
  const [audioSub, setAudioSub] = useState('reviews')
  const [brokerSub, setBrokerSub] = useState('dashboard')
  const [openReviewId, setOpenReviewId] = useState<string | null>(null)
  const [focusedFaqId, setFocusedFaqId] = useState<string | null>(null)
  const [focusedDocId, setFocusedDocId] = useState<string | null>(null)
  const [dark, setDark] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (touched) onReady(true)
  }, [touched, onReady])

  const handleTop = (id: TopTabId) => {
    setTop(id)
    setOpenReviewId(null)
    if (id !== 'faq') setFocusedFaqId(null)
    if (id !== 'docs') setFocusedDocId(null)
    setTouched(true)
  }

  const openQuestion = (questionId: string) => {
    setOpenReviewId(null)
    setFocusedFaqId(questionId)
    setTop('faq')
    setTouched(true)
  }

  const openDocument = (documentId: string) => {
    setOpenReviewId(null)
    setFocusedDocId(documentId)
    setTop('docs')
    setTouched(true)
  }

  return (
    <StageShell
      title="AI Training în intranet"
      caption="Apasă pe taburi ca să vezi fiecare secțiune. Audio AI e exemplul principal, Broker AI e schițat."
    >
      <IntranetFrame dark={dark} onToggleDark={() => setDark((d) => !d)}>
        <div className="flex flex-col gap-3 relative flex-1 min-h-0">
          <div>
            <div className="text-2xl font-semibold mb-3">AI Training</div>
            <TopTabs selected={top} onSelect={handleTop} />
          </div>

          {top === 'audio' && (
            <SubTabs
              tabs={AUDIO_TABS}
              selected={audioSub}
              onSelect={(id) => {
                setAudioSub(id)
                setTouched(true)
              }}
            />
          )}
          {top === 'broker' && (
            <SubTabs
              tabs={BROKER_TABS}
              selected={brokerSub}
              onSelect={(id) => {
                setBrokerSub(id)
                setTouched(true)
              }}
            />
          )}

          <div className="flex-1 min-h-0 relative">
            <AnimatePresence mode="wait">
              {top === 'audio' && audioSub === 'dashboard' && (
                <PanelWrapper key="audio-dash">
                  <AudioDashboard />
                </PanelWrapper>
              )}
              {top === 'audio' && audioSub === 'reviews' && (
                <PanelWrapper key="audio-rev">
                  <AudioReviewsTable
                    onOpenReview={(id) => {
                      setOpenReviewId(id)
                      setTouched(true)
                    }}
                  />
                </PanelWrapper>
              )}
              {top === 'broker' && brokerSub === 'dashboard' && (
                <PanelWrapper key="broker-dash">
                  <BrokerDashboard />
                </PanelWrapper>
              )}
              {top === 'broker' && brokerSub === 'conversations' && (
                <PanelWrapper key="broker-conv">
                  <BrokerConversations />
                </PanelWrapper>
              )}
              {top === 'faq' && (
                <PanelWrapper key="faq">
                  <FaqList focusId={focusedFaqId} />
                </PanelWrapper>
              )}
              {top === 'docs' && (
                <PanelWrapper key="docs">
                  <DocumentsList focusId={focusedDocId} />
                </PanelWrapper>
              )}
              {top === 'stats' && (
                <PanelWrapper key="stats">
                  <StatisticsPanel onOpenQuestion={openQuestion} onOpenDocument={openDocument} />
                </PanelWrapper>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {openReviewId && (
                <AudioReviewDetail
                  key={openReviewId}
                  reviewId={openReviewId}
                  onClose={() => setOpenReviewId(null)}
                  onOpenQuestion={openQuestion}
                  onOpenDocument={openDocument}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </IntranetFrame>
    </StageShell>
  )
}

function PanelWrapper({ children }: { children: React.ReactNode }) {
  return <div className="h-full">{children}</div>
}
