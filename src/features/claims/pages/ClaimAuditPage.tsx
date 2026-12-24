/**
 * Claims Audit search page (legacy "Claims Audit" page, InsurerPages/ViewClaimDoc.aspx).
 * Orchestrates search execution and result display. Document viewing (AWS S3) is Phase 2.
 */

import { useState } from 'react'
import { searchClaimAudit } from '@/core/services/claims/claimAuditApi'
import { useToast } from '@/core/toast'
import type { ClaimAuditItem } from '@/core/models/claims/claimAudit'
import { useClaimAuditSearch } from '@/core/hooks/claims/useClaimAuditSearch'
import { ClaimAuditFilterBar } from '../components/ClaimAuditFilterBar'
import { ClaimAuditTable } from '../components/ClaimAuditTable'
import styles from './ClaimAuditPage.module.css'

export function ClaimAuditPage() {
  const toast = useToast()
  const [records, setRecords] = useState<ClaimAuditItem[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const search = useClaimAuditSearch()

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!search.validate()) {
      return
    }

    try {
      setIsSearching(true)
      const response = await searchClaimAudit(search.toRequest())
      setRecords(response.data.records)

      if (response.data.records.length === 0) {
        toast.info(response.message ?? 'No record found for given search criteria.', 'No results')
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Search failed. Please try again.')
      setRecords([])
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className={styles.page}>
      <ClaimAuditFilterBar
        state={search.state}
        error={search.error}
        onSearchTypeChange={search.setSearchType}
        onSearchValueChange={search.setSearchValue}
        onSearch={handleSearch}
        isSearching={isSearching}
      />

      <ClaimAuditTable records={records} isLoading={isSearching} />
    </div>
  )
}
