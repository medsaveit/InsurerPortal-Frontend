/**
 * Pre-Auth Status API service layer.
 * Handles all backend communication for filter fetching, searching, and exporting.
 * Reuses HTTP client configuration for auth tokens and error handling.
 */

import { endpoints, http, type ApiSuccess } from '@/core/api'
import type {
  PreAuthBranchOfficesResponse,
  PreAuthFiltersResponse,
  PreAuthSearchRequest,
  PreAuthSearchResponse,
} from '@/features/claims/types/preAuth'

/**
 * Fetch initial filter options (companies, regional offices, branch offices).
 * Server-authoritative: profile always derived from authenticated user, never trusts client.
 */
export async function getPreAuthFilters() {
  const response = await http.get<ApiSuccess<PreAuthFiltersResponse>>(endpoints.claims.preAuthFilters)
  return response.data
}

/**
 * Fetch branch office options for a selected regional office.
 * Always includes synthetic "All" option when multiple BODOs exist (legacy behavior).
 */
export async function getPreAuthBranchOffices(regionalOfficeCode: string) {
  const response = await http.get<ApiSuccess<PreAuthBranchOfficesResponse>>(
    `${endpoints.claims.preAuthBranchOffices}?regionalOfficeCode=${encodeURIComponent(regionalOfficeCode)}`,
  )
  return response.data.branchOffices
}

/**
 * Execute Pre-Auth Status search.
 * Company code and office codes are always server-validated per the authenticated user's profile.
 * Returns 15 columns matching the legacy grid: FileNo, Intimation Date, Policy, Status, etc.
 */
export async function searchPreAuth(request: PreAuthSearchRequest): Promise<PreAuthSearchResponse> {
  return http.post<PreAuthSearchResponse>(endpoints.claims.preAuthSearch, {
    fromDate: request.fromDate,
    toDate: request.toDate,
    regionalOfficeCode: request.regionalOfficeCode,
    branchOfficeCode: request.branchOfficeCode,
  })
}

/**
 * Export Pre-Auth search results as Excel file (.xlsx).
 * Server-side export using ClosedXML ensures consistent formatting and large dataset handling.
 * File is downloaded directly to the user's default download directory.
 */
export async function exportPreAuth(request: PreAuthSearchRequest): Promise<Blob> {
  return http.postBlob(endpoints.claims.preAuthExport, {
    fromDate: request.fromDate,
    toDate: request.toDate,
    regionalOfficeCode: request.regionalOfficeCode,
    branchOfficeCode: request.branchOfficeCode,
  })
}

/**
 * Trigger Excel file download in the user's browser.
 * Uses blob URL and temporary anchor element (standard, no external libraries needed).
 */
export function downloadExcel(blob: Blob, filename: string = 'PreAuthStatus.xlsx'): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
