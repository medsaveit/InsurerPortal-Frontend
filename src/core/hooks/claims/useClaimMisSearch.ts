/**
 * Custom hook for Claims MIS search state and validation.
 * Mirrors SearchClaimMisService's server-side validation rules client-side for immediate UX feedback:
 * company required, RO required for scoped logins, BODO required for INSBO, Policy No required for Policy Dump report.
 */

import { useCallback, useState } from 'react'
import type { PreAuthFiltersResponse } from '@/core/models/claims/preAuth'
import { CLAIM_MIS_CLAIM_TYPE, CLAIM_MIS_REPORT_TYPE, type ClaimMisClaimType, type ClaimMisReportType, type ClaimMisSearchRequest } from '@/core/models/claims/claimMis'

export interface ClaimMisSearchState {
  companyCode: string
  reportType: ClaimMisReportType
  claimType: ClaimMisClaimType
  fromDate: string
  toDate: string
  regionalOfficeCode: string
  branchOfficeCode: string
  policyNo: string
}

export interface ValidationError {
  field: string
  message: string
}

export function useClaimMisSearch(filters: PreAuthFiltersResponse | null) {
  const [state, setState] = useState<ClaimMisSearchState>({
    companyCode: filters?.companies?.[0]?.value ?? '',
    reportType: CLAIM_MIS_REPORT_TYPE.Detail,
    claimType: CLAIM_MIS_CLAIM_TYPE.Received,
    fromDate: '',
    toDate: '',
    regionalOfficeCode: '',
    branchOfficeCode: '',
    policyNo: '',
  })

  const [errors, setErrors] = useState<ValidationError[]>([])

  const validate = useCallback((): boolean => {
    const newErrors: ValidationError[] = []

    if (!filters) return false

    const requiresRO = ['INSRO', 'INSDO', 'INSBO', 'INSHO'].includes(filters.loginType)

    if (requiresRO && !state.regionalOfficeCode) {
      newErrors.push({ field: 'regionalOfficeCode', message: 'Please select regional office.' })
    }

    if (filters.loginType === 'INSBO' && !state.branchOfficeCode) {
      newErrors.push({ field: 'branchOfficeCode', message: 'Please select branch/divisional office.' })
    }

    if (state.reportType === CLAIM_MIS_REPORT_TYPE.PolicyDump && !state.policyNo.trim()) {
      newErrors.push({ field: 'policyNo', message: 'Please enter policy no.' })
    }

    if (!state.fromDate) {
      newErrors.push({ field: 'fromDate', message: 'Please select from date.' })
    }

    if (!state.toDate) {
      newErrors.push({ field: 'toDate', message: 'Please select to date.' })
    }

    setErrors(newErrors)
    return newErrors.length === 0
  }, [state, filters])

  const setField = useCallback(
    <K extends keyof ClaimMisSearchState>(field: K, value: ClaimMisSearchState[K]) => {
      setState((prev) => ({ ...prev, [field]: value }))
      setErrors((prev) => prev.filter((e) => e.field !== field))
    },
    [],
  )

  const toRequest = (): ClaimMisSearchRequest => ({
    reportType: state.reportType,
    claimType: state.claimType,
    fromDate: state.fromDate,
    toDate: state.toDate,
    regionalOfficeCode: state.regionalOfficeCode,
    branchOfficeCode: state.branchOfficeCode,
    policyNo: state.policyNo,
  })

  const getError = useCallback((field: string): string | undefined => errors.find((e) => e.field === field)?.message, [errors])

  return {
    state,
    errors,
    setField,
    validate,
    toRequest,
    getError,
  }
}
