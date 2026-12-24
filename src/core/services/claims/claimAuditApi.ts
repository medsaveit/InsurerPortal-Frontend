
import { endpoints, http, type ApiSuccess } from '@/core/api'
import type { ClaimAuditSearchRequest, ClaimAuditSearchResponse } from '@/core/models/claims/claimAudit'

export async function searchClaimAudit(
  request: ClaimAuditSearchRequest,
): Promise<ApiSuccess<ClaimAuditSearchResponse>> {
  return http.post<ApiSuccess<ClaimAuditSearchResponse>>(endpoints.claims.auditSearch, request)
}
