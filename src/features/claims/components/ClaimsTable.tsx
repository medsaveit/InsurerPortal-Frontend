import { Icon } from '@/core/components/ui'
import type { ClaimRow, ClaimSegment } from '../types'
import styles from './ClaimsTable.module.css'

const segments: ClaimSegment[] = ['Retail', 'Group']
const money = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function ClaimsTable({ rows }: { rows: ClaimRow[] }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Claim No</th>
              <th>RO Code</th>
              <th>Hospital Code</th>
              <th>Company</th>
              <th>Claim Period</th>
              <th>Status</th>
              <th className={styles.right}>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          {segments.map((segment) => {
            const list = rows.filter((r) => r.segment === segment)
            if (list.length === 0) return null
            return (
              <tbody key={segment}>
                <tr className={styles.segment}>
                  <td colSpan={8}>{segment.toUpperCase()} CLAIMS</td>
                </tr>
                {list.map((row) => (
                  <tr key={row.claimNo}>
                    <td className={styles.mono}>{row.claimNo}</td>
                    <td>
                      <span className={styles.code}>{row.roCode}</span>
                    </td>
                    <td className={styles.strong}>{row.hospitalCode}</td>
                    <td className={styles.company} title={row.company}>
                      {row.company}
                    </td>
                    <td className={styles.muted}>{row.period}</td>
                    <td>
                      <span className={`${styles.pill} ${styles[row.status.toLowerCase()]}`}>{row.status}</span>
                    </td>
                    <td className={styles.right}>
                      <strong>{money.format(row.amount)}</strong>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <button type="button" className={styles.action}>
                          <Icon name="file" size={15} />
                          Details
                        </button>
                        <button type="button" className={styles.action}>
                          <Icon name="download" size={15} />
                          Export PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )
          })}
        </table>
      </div>
      {rows.length === 0 && <p className={styles.empty}>No claims match your search.</p>}
    </div>
  )
}
