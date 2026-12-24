/**
 * Claims Audit search results table.
 * Matches the legacy grid (InsurerPages/ViewClaimDoc.aspx): File No., IC Claim No., Policy No.,
 * Card No., Member Name, Admission Date, Hospital Name, Claimed Amt, Deduction Amt, Status.
 * Note: "View Claim File" and "View Policy Copy" document links (AWS S3) are deferred to Phase 2.
 */

import { Icon } from '@/core/components/ui'
import type { ClaimAuditItem } from '@/core/models/claims/claimAudit'
import styles from './ClaimAuditTable.module.css'

const currency = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

interface ClaimAuditTableProps {
  records: ClaimAuditItem[]
  isLoading: boolean
}

export function ClaimAuditTable({ records, isLoading }: ClaimAuditTableProps) {
  if (isLoading) {
    return (
      <div className={styles.empty}>
        <Icon name="refresh" size={24} />
        <p>Loading results...</p>
      </div>
    )
  }

  if (records.length === 0) {
    return <div className={styles.empty}>No record found for given search criteria.</div>
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.srNo}>SR.NO</th>
              <th>File No.</th>
              <th>IC Claim No.</th>
              <th>Policy No.</th>
              <th>Card No.</th>
              <th>Member Name</th>
              <th>Admission Date</th>
              <th>Hospital Name</th>
              <th className={styles.amount}>Claimed Amt</th>
              <th className={styles.amount}>Approved Amt</th>
              <th className={styles.amount}>Deduction Amt</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={`${record.fileNo}-${index}`}>
                <td className={styles.srNo}>{index + 1}</td>
                <td className={styles.fileNo}>
                  <span className={styles.code}>{record.fileNo}</span>
                </td>
                <td className={styles.muted}>{record.icClaimNo}</td>
                <td><span className={styles.policyNo}>{record.policyNo}</span></td>
                <td className={styles.muted}>{record.cardNo}</td>
                <td className={styles.strong}>{record.memberName}</td>
                <td className={styles.muted}>{record.admissionDate}</td>
                <td title={record.hospitalName} className={styles.truncate}>
                  {record.hospitalName}
                </td>
                <td className={styles.amount}>{currency.format(parseFloat(record.claimedAmount) || 0)}</td>
                <td className={styles.amount}>{currency.format(parseFloat(record.approvedAmount) || 0)}</td>
                <td className={styles.amount}>{currency.format(parseFloat(record.deduction) || 0)}</td>
                <td>
                  <span className={`${styles.status} ${styles[record.claimStatus.toLowerCase()] ?? ''}`}>
                    {record.claimStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
