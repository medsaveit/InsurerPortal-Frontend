import { Icon, type IconName } from '@/core/components/ui'
import type { ClaimRow, ClaimStatus } from '../types'
import styles from './ClaimStatChips.module.css'

type Chip = {
  label: string
  value: number
  icon: IconName
  tone: 'purple' | 'green' | 'amber' | 'red'
}

export function ClaimStatChips({ rows }: { rows: ClaimRow[] }) {
  const count = (statuses: ClaimStatus[]) => rows.filter((r) => statuses.includes(r.status)).length

  const chips: Chip[] = [
    { label: 'Total Claims', value: rows.length, icon: 'file', tone: 'purple' },
    { label: 'Settled', value: count(['Settled']), icon: 'check', tone: 'green' },
    { label: 'Pending', value: count(['Pending']), icon: 'claim', tone: 'amber' },
    { label: 'Query / Rejected', value: count(['Query', 'Rejected']), icon: 'alert', tone: 'red' },
  ]

  return (
    <section className={styles.grid} aria-label="Claim summary">
      {chips.map((chip) => (
        <article key={chip.label} className={`${styles.chip} ${styles[chip.tone]}`}>
          <span className={styles.label}>
            <Icon name={chip.icon} size={18} />
            {chip.label}
          </span>
          <strong>{chip.value}</strong>
        </article>
      ))}
    </section>
  )
}
