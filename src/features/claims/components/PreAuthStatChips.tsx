import { Icon, type IconName } from '@/core/components/ui'
import type { PreAuthRecordItem } from '@/core/models/claims/preAuth'
import styles from './PreAuthStatChips.module.css'

type Chip = {
  label: string
  value: number
  icon: IconName
  tone: 'purple' | 'green' | 'amber' | 'red'
}

export function PreAuthStatChips({ records }: { records: PreAuthRecordItem[] }) {
  const count = (statuses: string[]) =>
    records.filter((r) => statuses.includes(r.status.toLowerCase())).length

  const chips: Chip[] = [
    { label: 'Total Records', value: records.length, icon: 'file', tone: 'purple' },
    { label: 'Approved', value: count(['approved']), icon: 'check', tone: 'green' },
    { label: 'Pending', value: count(['pending']), icon: 'claim', tone: 'amber' },
    { label: 'Rejected', value: count(['rejected']), icon: 'alert', tone: 'red' },
  ]

  return (
    <section className={styles.grid} aria-label="Pre-Auth summary">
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
