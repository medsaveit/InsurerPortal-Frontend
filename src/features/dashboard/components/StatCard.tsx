import { Icon } from '@/core/components/ui'
import type { Kpi } from '@/core/models/dashboard/types'
import styles from './StatCard.module.css'

export function StatCard({ kpi }: { kpi: Kpi }) {
  const positive = kpi.change >= 0
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={`${styles.icon} ${styles[kpi.tone]}`}>
          <Icon name={kpi.icon} size={22} />
        </span>
        <span className={`${styles.change} ${positive ? styles.up : styles.down}`}>
          <Icon name={positive ? 'up' : 'down'} size={14} strokeWidth={2.4} />
          {Math.abs(kpi.change)}%
        </span>
      </div>
      <strong className={styles.value}>{kpi.value}</strong>
      <span className={styles.label}>{kpi.label}</span>
    </article>
  )
}
