import type { RecentClaim } from '@/core/models/dashboard/types'
import styles from './RecentClaims.module.css'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export function RecentClaims({ claims }: { claims: RecentClaim[] }) {
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Claim no.</th>
            <th>Patient</th>
            <th>Hospital</th>
            <th className={styles.right}>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((claim) => (
            <tr key={claim.claimNo}>
              <td className={styles.mono}>{claim.claimNo}</td>
              <td><strong>{claim.patient}</strong></td>
              <td className={styles.muted}>{claim.hospital}</td>
              <td className={styles.right}>{inr.format(claim.amount)}</td>
              <td>
                <span className={`${styles.pill} ${styles[claim.status.toLowerCase()]}`}>{claim.status}</span>
              </td>
              <td className={styles.muted}>{claim.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
