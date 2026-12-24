/**
 * Claims MIS search page (legacy "CLAIM MIS" page, InsurerPages/ClaimStatus.aspx).
 * Orchestrates filter fetching, cascading branch-office lookup and search execution.
 * Report Type (Detail/Summary/Policy Dump) x Claim Type determines which of 9 result
 * shapes comes back; ClaimMisResultsTable renders whichever one is populated.
 */

import { useEffect, useState } from 'react'
import { getClaimMisBranchOffices, getClaimMisFilters, searchClaimMis } from '@/core/services/claims/claimMisApi'
import { useToast } from '@/core/toast'
import type { PreAuthFiltersResponse } from '@/core/models/claims/preAuth'
import type { ClaimMisSearchResponse } from '@/core/models/claims/claimMis'
import { useClaimMisSearch } from '@/core/hooks/claims/useClaimMisSearch'
import { ClaimMisFilterBar } from '../components/ClaimMisFilterBar'
import { ClaimMisResultsTable } from '../components/ClaimMisResultsTable'
import styles from './ClaimMisPage.module.css'

export function ClaimMisPage() {
  const toast = useToast()
  const [filters, setFilters] = useState<PreAuthFiltersResponse | null>(null)
  const [response, setResponse] = useState<ClaimMisSearchResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingBranchOffices, setIsLoadingBranchOffices] = useState(false)

  const search = useClaimMisSearch(filters)

  useEffect(() => {
    const loadFilters = async () => {
      try {
        setIsLoading(true)
        const filtersData = await getClaimMisFilters()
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

  useEffect(() => {
    if (!search.state.regionalOfficeCode || !filters) return

    const loadBranchOffices = async () => {
      try {
        setIsLoadingBranchOffices(true)
        const branchOffices = await getClaimMisBranchOffices(search.state.regionalOfficeCode)
        setFilters((prev) => (prev ? { ...prev, branchOffices } : null))
        // Legacy dropdown always lands on SelectedIndex = 0 after binding (usually the
        // synthetic "All" option GetClaimsBranchOfficesService prepends). Leaving this
        // blank sends BODO='' to usp_InsurerClaimStatus, which the SP treats as a real
        // (non-"All") office code and filters on an empty substring, matching zero rows.
        search.setField('branchOfficeCode', branchOffices[0]?.value ?? '')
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
      const result = await searchClaimMis(search.toRequest())
      setResponse(result.data)

      const hasRows = Object.values(result.data).some((value) => Array.isArray(value) && value.length > 0)
      if (!hasRows) {
        toast.info(result.message ?? 'No record found according to your search criteria.', 'No results')
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Search failed. Please try again.')
      setResponse(null)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className={styles.page}>
      <ClaimMisFilterBar
        filters={filters}
        isLoading={isLoading}
        isLoadingBranchOffices={isLoadingBranchOffices}
        state={search.state}
        errors={{
          companyCode: search.getError('companyCode'),
          fromDate: search.getError('fromDate'),
          toDate: search.getError('toDate'),
          reportType: search.getError('reportType'),
          claimType: search.getError('claimType'),
          regionalOfficeCode: search.getError('regionalOfficeCode'),
          branchOfficeCode: search.getError('branchOfficeCode'),
          policyNo: search.getError('policyNo'),
        }}
        onCompanyChange={(value) => search.setField('companyCode', value)}
        onReportTypeChange={(value) => search.setField('reportType', value)}
        onClaimTypeChange={(value) => search.setField('claimType', value)}
        onFromDateChange={(value) => search.setField('fromDate', value)}
        onToDateChange={(value) => search.setField('toDate', value)}
        onRegionalOfficeChange={(value) => search.setField('regionalOfficeCode', value)}
        onBranchOfficeChange={(value) => search.setField('branchOfficeCode', value)}
        onPolicyNoChange={(value) => search.setField('policyNo', value)}
        onSearch={handleSearch}
        isSearching={isSearching}
      />

      <ClaimMisResultsTable response={response} isLoading={isSearching} />
    </div>
  )
}
