import type { StatusSlice } from '@/core/models/dashboard/types'
import styles from './Charts.module.css'

const radius = 62
const circumference = 2 * Math.PI * radius

export function StatusDonut({ data }: { data: StatusSlice[] }) {
  const total = data.reduce((sum, s) => sum + s.value, 0)
  let offset = 0

  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 160 160" className={styles.donut} role="img" aria-label="Claims by status">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="#eef2fa" strokeWidth="18" />
        {data.map((slice) => {
          const length = (slice.value / total) * circumference
          const circle = (
            <circle
              key={slice.label}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth="18"
              strokeDasharray={`${length - 3} ${circumference - length + 3}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
            />
          )
          offset += length
          return circle
        })}
        <text x="80" y="76" textAnchor="middle" className={styles.donutValue}>
          {total.toLocaleString('en-IN')}
        </text>
        <text x="80" y="95" textAnchor="middle" className={styles.axis}>
          Total claims
        </text>
      </svg>
      <ul className={styles.donutLegend}>
        {data.map((slice) => (
          <li key={slice.label}>
            <i style={{ background: slice.color }} />
            <span>{slice.label}</span>
            <strong>{Math.round((slice.value / total) * 100)}%</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}
