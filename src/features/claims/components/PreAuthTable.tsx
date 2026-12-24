/**
 * Pre-Auth Status search results table.
 * Displays 15 columns matching the legacy grid layout.
 * Note: "View Document" and "Print Letter" links are deferred to future migration (GetReport.aspx, crejectletterfur.asp).
 */

import { Icon } from '@/core/components/ui'
import type { PreAuthRecordItem } from '@/core/models/claims/preAuth'
import styles from './PreAuthTable.module.css'

const currency = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const formatDate = (dateStr: string) => {
  if (!dateStr) return ''
  const [day, month, year] = dateStr.split('/')
  if (!day || !month || !year) return dateStr
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthNum = parseInt(month, 10)
  const monthName = monthNames[monthNum - 1]
  return `${day}/${monthName}/${year}`
}

interface PreAuthTableProps {
  records: PreAuthRecordItem[]
  isLoading: boolean
}

export function PreAuthTable({ records, isLoading }: PreAuthTableProps) {
  if (isLoading) {
    return (
      <div className={styles.empty}>
        <Icon name="refresh" size={24} />
        <p>Loading results...</p>
      </div>
    )
  }

  if (records.length === 0) {
    return <div className={styles.empty}>No record found according to your search criteria.</div>
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.srNo}>SR.NO</th>
              <th>File No.</th>
              <th>Policy No.</th>
              <th>Intimation Date</th>
              <th>Status</th>
              <th>Card No.</th>
              <th>Patient Name</th>
              <th>Proposer Name</th>
              <th className={styles.amount}>Approved Amt</th>
              <th>Approved Date</th>
              <th>Admission Date</th>
              <th>Hospital Name</th>
              <th>Hospital Address</th>
              <th>Disease</th>
              <th>EMPCODE</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={`${record.fileNo}-${index}`}>
                <td className={styles.srNo}>{index + 1}</td>
                <td className={styles.fileNo}>
                  <span className={styles.code}>{record.fileNo}</span>
                </td>
                <td><span className={styles.policyNo}>{record.policyNo}</span></td>
                <td className={styles.intimationDate}>{formatDate(record.intimationDate)}</td>
                <td>
                  <span className={`${styles.status} ${styles[record.status.toLowerCase()]}`}>
                    {record.status}
                  </span>
                </td>
                <td className={styles.muted}>{record.cardNo}</td>
                <td className={styles.strong}>{record.patientName}</td>
                <td>{record.proposerName}</td>
                <td className={styles.amount}>{currency.format(parseFloat(record.approvedAmount) || 0)}</td>
                <td className={styles.muted}>{formatDate(record.approvedDate)}</td>
                <td className={styles.muted}>{formatDate(record.admissionDate)}</td>
                <td title={record.hospitalName} className={styles.truncate}>
                  {record.hospitalName}
                </td>
                <td title={record.hospitalAddress} className={`${styles.truncate} ${styles.muted}`}>
                  {record.hospitalAddress}
                </td>
                <td>
                  <span className={styles.tag}>{record.disease}</span>
                </td>
                <td className={styles.muted}>{record.empCode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
