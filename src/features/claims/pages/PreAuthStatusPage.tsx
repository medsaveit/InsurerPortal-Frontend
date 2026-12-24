/**
 * Pre-Auth Status search page.
 * Orchestrates filter fetching, search execution, export functionality.
 * Manages loading states, error handling, and cascading dropdown behavior.
 */

import { useEffect, useState } from 'react'
import { downloadExcel, exportPreAuth, getPreAuthBranchOffices, getPreAuthFilters, searchPreAuth } from '@/core/services/claims/preAuthApi'
import { useToast } from '@/core/toast'
import type { PreAuthFiltersResponse, PreAuthRecordItem } from '@/core/models/claims/preAuth'
import { usePreAuthSearch } from '@/core/hooks/claims/usePreAuthSearch'
import { PreAuthFilterBar } from '../components/PreAuthFilterBar'
import { PreAuthTable } from '../components/PreAuthTable'
import styles from './PreAuthStatusPage.module.css'

export function PreAuthStatusPage() {
  const toast = useToast()
  const [filters, setFilters] = useState<PreAuthFiltersResponse | null>(null)
  const [records, setRecords] = useState<PreAuthRecordItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isLoadingBranchOffices, setIsLoadingBranchOffices] = useState(false)

  const search = usePreAuthSearch(filters)

  /**
   * Load initial filter options when page mounts.
   * This call fetches the user's profile and all available options.
   */
  useEffect(() => {
    const loadFilters = async () => {
      try {
        setIsLoading(true)
        const filtersData = await getPreAuthFilters()
        setFilters(filtersData)
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load filters.', 'Could not load page')
      } finally {
        setIsLoading(false)
      }
    }

    loadFilters()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /**
   * Fetch branch offices when regional office changes.
   * This implements the legacy dropdown-change handler behavior.
   */
  useEffect(() => {
    if (!search.state.regionalOfficeCode || !filters) return

    const loadBranchOffices = async () => {
      try {
        setIsLoadingBranchOffices(true)
        const branchOffices = await getPreAuthBranchOffices(search.state.regionalOfficeCode)
        setFilters((prev) => (prev ? { ...prev, branchOffices } : null))
        // Reset branch office selection when RO changes
        search.setField('branchOfficeCode', '')
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load branch offices.')
      } finally {
        setIsLoadingBranchOffices(false)
      }
    }

    loadBranchOffices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.state.regionalOfficeCode])

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!search.validate()) {
      toast.warning(search.errors[0]?.message ?? 'Please fill in the required fields.', 'Incomplete search')
      return
    }

    try {
      setIsSearching(true)
      const response = await searchPreAuth(search.toRequest())
      setRecords(response.data)

      if (response.data.length === 0) {
        toast.info(response.message ?? 'No record found according to your search criteria.', 'No results')
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Search failed. Please try again.')
      setRecords([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleExport = async () => {
    if (!search.validate()) {
      toast.warning(search.errors[0]?.message ?? 'Please fill in the required fields.', 'Incomplete search')
      return
    }

    try {
      setIsExporting(true)
      const blob = await exportPreAuth(search.toRequest())
      downloadExcel(blob, 'PreAuthStatus.xlsx')
      toast.success('Your Pre-Auth Status report has been downloaded.', 'Export complete')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Export failed. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className={styles.page}>
      <PreAuthFilterBar
        filters={filters}
        isLoading={isLoading}
        isLoadingBranchOffices={isLoadingBranchOffices}
        state={search.state}
        errors={{
          fromDate: search.getError('fromDate'),
          toDate: search.getError('toDate'),
          companyCode: search.getError('companyCode'),
          regionalOfficeCode: search.getError('regionalOfficeCode'),
          branchOfficeCode: search.getError('branchOfficeCode'),
        }}
        onFromDateChange={(value) => search.setField('fromDate', value)}
        onToDateChange={(value) => search.setField('toDate', value)}
        onCompanyChange={(value) => search.setField('companyCode', value)}
        onRegionalOfficeChange={(value) => search.setField('regionalOfficeCode', value)}
        onBranchOfficeChange={(value) => search.setField('branchOfficeCode', value)}
        onSearch={handleSearch}
        onExport={handleExport}
        isSearching={isSearching || isExporting}
      />

      {/* <PreAuthStatChips records={records} /> */}
      <PreAuthTable records={records} isLoading={isSearching} />
    </div>
  )
}
