import { useMemo, useState } from 'react'
import { ClaimFilterBar } from '../components/ClaimFilterBar'
import { ClaimStatChips } from '../components/ClaimStatChips'
import { ClaimsTable } from '../components/ClaimsTable'
import { claimRows } from '../mockData'
import styles from './ClaimStatusPage.module.css'

export function ClaimStatusPage() {
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return claimRows
    return claimRows.filter((r) =>
      [r.claimNo, r.roCode, r.hospitalCode, r.company].some((v) => v.toLowerCase().includes(q)),
    )
  }, [query])

  return (
    <div className={styles.page}>
      <ClaimFilterBar query={query} onQueryChange={setQuery} />
      <ClaimStatChips rows={rows} />
      <ClaimsTable rows={rows} />
    </div>
  )
}
