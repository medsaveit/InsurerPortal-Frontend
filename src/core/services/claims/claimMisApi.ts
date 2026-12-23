/**
 * Claims MIS API service layer (legacy "CLAIM MIS" page, InsurerPages/ClaimStatus.aspx).
 * Filters/branch-offices reuse the same response shapes as Pre-Auth Status, since the backend's
 * GetClaimsOfficeFiltersService / GetClaimsBranchOfficesService are shared across both modules.
 */

import { endpoints, http, type ApiSuccess } from '@/core/api'
import type { PreAuthBranchOfficesResponse, PreAuthFiltersResponse } from '@/features/claims/types/preAuth'
import type { ClaimMisApiResponse, ClaimMisSearchRequest } from '@/features/claims/types/claimMis'

/** Fetch initial filter options (companies, regional offices, branch offices). Server-authoritative profile. */
export async function getClaimMisFilters() {
  const response = await http.get<ApiSuccess<PreAuthFiltersResponse>>(endpoints.claims.misFilters)
  return response.data
}

/** Fetch branch office options for a selected regional office (always includes synthetic "All" option). */
export async function getClaimMisBranchOffices(regionalOfficeCode: string) {
  const response = await http.get<ApiSuccess<PreAuthBranchOfficesResponse>>(
    `${endpoints.claims.misBranchOffices}?regionalOfficeCode=${encodeURIComponent(regionalOfficeCode)}`,
  )
  return response.data.branchOffices
}

/**
 * Execute Claims MIS search. Exactly one field of the response is populated, matching
 * the request's ReportType + ClaimType combination (Detail/Summary x 5 claim types, or Policy Dump).
 */
export async function searchClaimMis(request: ClaimMisSearchRequest): Promise<ClaimMisApiResponse> {
  return http.post<ClaimMisApiResponse>(endpoints.claims.misSearch, request)
}
