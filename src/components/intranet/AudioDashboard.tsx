import StatCard from './StatCard'

export default function AudioDashboard() {
  return (
    <div className="flex flex-col gap-5 mt-4">
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Apeluri analizate luna asta" value="142" delta="+23 vs. luna trecută" accent="blue" />
        <StatCard label="Nota medie" value="8.4" delta="din 10" accent="green" />
        <StatCard label="Verificate de helpdesk" value="98" delta="69% din total" accent="neutral" />
        <StatCard label="În așteptare" value="44" delta="de verificat" accent="neutral" />
      </div>

      <div className="rounded-md border border-[var(--color-intranet-border)] bg-[var(--color-intranet-surface)] p-4">
        <div className="text-sm font-medium text-[var(--color-intranet-text)] mb-2">
          Evoluție notă medie · ultimele 30 de zile
        </div>
        <FauxLineChart />
      </div>
    </div>
  )
}

function FauxLineChart() {
  const points = [7.2, 7.6, 7.5, 8.0, 8.2, 7.9, 8.4, 8.1, 8.6, 8.5, 8.7, 8.4, 8.5]
  const max = 10
  const min = 6
  const w = 600
  const h = 140
  const stepX = w / (points.length - 1)
  const path = points
    .map((p, i) => {
      const x = i * stepX
      const y = h - ((p - min) / (max - min)) * h
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-32">
      <defs>
        <linearGradient id="audio-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#61A60E" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#61A60E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#audio-area)" />
      <path d={path} fill="none" stroke="#61A60E" strokeWidth="2" />
      {points.map((p, i) => {
        const x = i * stepX
        const y = h - ((p - min) / (max - min)) * h
        return <circle key={i} cx={x} cy={y} r="3" fill="#61A60E" />
      })}
    </svg>
  )
}
