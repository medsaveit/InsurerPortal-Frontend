/**
 * Claims MIS search results table.
 * Generic/config-driven: renders any of the 9 Report Type x Claim Type result shapes
 * from a single column config (see claimMisColumns.ts), instead of 9 near-duplicate table components.
 */

import { Icon } from '@/core/components/ui'
import type { ClaimMisSearchResponse } from '@/core/models/claims/claimMis'
import { resolveClaimMisTable } from './claimMisColumns'
import styles from './ClaimMisResultsTable.module.css'

interface ClaimMisResultsTableProps {
  response: ClaimMisSearchResponse | null
  isLoading: boolean
}

export function ClaimMisResultsTable({ response, isLoading }: ClaimMisResultsTableProps) {
  if (isLoading) {
    return (
      <div className={styles.empty}>
        <Icon name="refresh" size={24} />
        <p>Loading results...</p>
      </div>
    )
  }

  const table = response ? resolveClaimMisTable(response) : null

  if (!table || table.rows.length === 0) {
    return <div className={styles.empty}>No record found according to your search criteria.</div>
  }

  const { rows, columns } = table

  return (
    <div className={styles.wrap}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.srNo}>SR.NO</th>
              {columns.map((column) => (
                <th key={column.key} className={column.align === 'right' ? styles.amount : undefined}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td className={styles.srNo}>{index + 1}</td>
                {columns.map((column) => {
                  const value = row[column.key]
                  return (
                    <td
                      key={column.key}
                      className={[
                        column.align === 'right' ? styles.amount : '',
                        column.truncate ? styles.truncate : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      title={column.truncate ? String(value ?? '') : undefined}
                    >
                      {value === null || value === undefined || value === '' ? '-' : String(value)}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
