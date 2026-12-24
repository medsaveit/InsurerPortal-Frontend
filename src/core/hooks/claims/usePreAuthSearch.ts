/**
 * Custom hook for Pre-Auth Status search state and validation.
 * Encapsulates filter logic, validation rules, and search constraints per login type.
 * Replicates backend validation logic client-side for immediate UX feedback.
 */

import { useCallback, useState } from 'react'
import type { PreAuthFiltersResponse, PreAuthSearchRequest } from '@/core/models/claims/preAuth'

export interface PreAuthSearchState {
  fromDate: string
  toDate: string
  companyCode: string
  regionalOfficeCode: string
  branchOfficeCode: string
}

export interface ValidationError {
  field: string
  message: string
}

export function usePreAuthSearch(filters: PreAuthFiltersResponse | null) {
  const [state, setState] = useState<PreAuthSearchState>({
    fromDate: '',
    toDate: '',
    companyCode: filters?.companies[0]?.value ?? '',
    regionalOfficeCode: '',
    branchOfficeCode: '',
  })

  const [errors, setErrors] = useState<ValidationError[]>([])

  /**
   * Validate search request according to login type rules.
   * Server will re-validate, but client-side validation provides immediate feedback.
   */
  const validate = useCallback((): boolean => {
    const newErrors: ValidationError[] = []

    if (!state.companyCode) {
      newErrors.push({ field: 'companyCode', message: 'Please select company.' })
    }

    if (!filters) return false

    const requiresRO = [
      'INSRO',
      'INSDO',
      'INSBO',
      'INSHO',
    ].includes(filters.loginType)

    if (requiresRO && !state.regionalOfficeCode) {
      newErrors.push({ field: 'regionalOfficeCode', message: 'Please select regional office.' })
    }

    if (filters.loginType === 'INSBO' && !state.branchOfficeCode) {
      newErrors.push({ field: 'branchOfficeCode', message: 'Please select branch/divisional office.' })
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
    (field: keyof PreAuthSearchState, value: string) => {
      setState((prev) => ({ ...prev, [field]: value }))
      setErrors((prev) => prev.filter((e) => e.field !== field))
    },
    [],
  )

  const toRequest = (): PreAuthSearchRequest => ({
    fromDate: state.fromDate,
    toDate: state.toDate,
    regionalOfficeCode: state.regionalOfficeCode,
    branchOfficeCode: state.branchOfficeCode,
  })

  const hasError = useCallback((field: string): boolean => errors.some((e) => e.field === field), [errors])

  const getError = useCallback((field: string): string | undefined => errors.find((e) => e.field === field)?.message, [errors])

  return {
    state,
    errors,
    setField,
    validate,
    toRequest,
    hasError,
    getError,
  }
}
