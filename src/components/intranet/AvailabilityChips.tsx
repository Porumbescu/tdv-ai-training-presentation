import { cn } from '../../lib/cn'
import type { AiCode } from '../../data/mockFaqs'

interface Props {
  availableFor: AiCode[]
  size?: 'sm' | 'md'
}

const CONFIG: Record<AiCode, { label: string; color: string }> = {
  broker: { label: 'Broker', color: '#236092' },
  audio: { label: 'Audio', color: '#61A60E' },
}

export default function AvailabilityChips({ availableFor, size = 'sm' }: Props) {
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
  return (
    <div className="flex gap-1.5">
      {(Object.keys(CONFIG) as AiCode[]).map((code) => {
        const isOn = availableFor.includes(code)
        const cfg = CONFIG[code]
        return (
          <span
            key={code}
            className={cn('rounded-pill font-medium border', padding)}
            style={{
              color: isOn ? '#fff' : cfg.color,
              backgroundColor: isOn ? cfg.color : 'transparent',
              borderColor: cfg.color,
            }}
          >
            {cfg.label}
          </span>
        )
      })}
    </div>
  )
}
