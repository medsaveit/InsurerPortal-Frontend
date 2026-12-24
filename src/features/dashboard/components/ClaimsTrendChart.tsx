import type { MonthlyPoint } from '@/core/models/dashboard/types'
import styles from './Charts.module.css'

const width = 620
const height = 260
const pad = { top: 16, right: 12, bottom: 30, left: 40 }

function scale(points: MonthlyPoint[], key: 'received' | 'settled', max: number) {
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  return points.map((p, i) => ({
    x: pad.left + (i / (points.length - 1)) * innerW,
    y: pad.top + innerH - (p[key] / max) * innerH,
  }))
}

function line(coords: { x: number; y: number }[]) {
  return coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ')
}

export function ClaimsTrendChart({ data }: { data: MonthlyPoint[] }) {
  const max = Math.ceil(Math.max(...data.map((d) => d.received)) / 400) * 400
  const received = scale(data, 'received', max)
  const settled = scale(data, 'settled', max)
  const baseline = height - pad.bottom
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <div>
      <div className={styles.legend}>
        <span><i style={{ background: 'var(--brand-500)' }} /> Received</span>
        <span><i style={{ background: 'var(--accent)' }} /> Settled</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.chart} role="img" aria-label="Claims received and settled per month">
        <defs>
          <linearGradient id="area-received" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b73f0" stopOpacity="0.28" />
            <stop offset="1" stopColor="#3b73f0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => {
          const y = pad.top + (1 - t) * (height - pad.top - pad.bottom)
          return (
            <g key={t}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#e3e8f2" strokeDasharray="4 5" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" className={styles.axis}>
                {Math.round(max * t)}
              </text>
            </g>
          )
        })}
        <path d={`${line(received)} L${received.at(-1)!.x} ${baseline} L${received[0].x} ${baseline} Z`} fill="url(#area-received)" />
        <path d={line(received)} fill="none" stroke="#3b73f0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d={line(settled)} fill="none" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {received.map((c, i) => (
          <circle key={data[i].month} cx={c.x} cy={c.y} r="4" fill="#fff" stroke="#3b73f0" strokeWidth="2.5" />
        ))}
        {settled.map((c, i) => (
          <circle key={data[i].month} cx={c.x} cy={c.y} r="4" fill="#fff" stroke="#14b8a6" strokeWidth="2.5" />
        ))}
        {data.map((d, i) => (
          <text key={d.month} x={received[i].x} y={height - 8} textAnchor="middle" className={styles.axis}>
            {d.month}
          </text>
        ))}
      </svg>
    </div>
  )
}
