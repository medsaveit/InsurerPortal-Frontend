/**
 * Custom hook for Claims Audit search state and validation.
 * Mirrors the legacy page's single required field: File No. / Policy No. / IC Claim No.
 */

import { useCallback, useState } from 'react'
import { CLAIM_AUDIT_SEARCH_TYPES, type ClaimAuditSearchType } from '@/core/models/claims/claimAudit'

export interface ClaimAuditSearchState {
  searchType: ClaimAuditSearchType
  searchValue: string
}

export function useClaimAuditSearch() {
  const [state, setState] = useState<ClaimAuditSearchState>({
    searchType: CLAIM_AUDIT_SEARCH_TYPES.FileNo,
    searchValue: '',
  })

  const [error, setError] = useState<string | undefined>(undefined)

  const setSearchType = useCallback((searchType: ClaimAuditSearchType) => {
    setState((prev) => ({ ...prev, searchType }))
  }, [])

  const setSearchValue = useCallback((searchValue: string) => {
    setState((prev) => ({ ...prev, searchValue }))
    setError(undefined)
  }, [])

  const validate = useCallback((): boolean => {
    if (!state.searchValue.trim()) {
      setError('Please enter File No., Policy No. or IC Claim No.')
      return false
    }

    setError(undefined)
    return true
  }, [state.searchValue])

  const toRequest = useCallback(
    () => ({ searchValue: state.searchValue.trim(), searchType: state.searchType }),
    [state],
  )

  return { state, error, setSearchType, setSearchValue, validate, toRequest }
}
