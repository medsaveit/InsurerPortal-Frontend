/**
 * Type definitions for the Claims Audit module (legacy "Claims Audit" page, InsurerPages/ViewClaimDoc.aspx).
 * Mirrors backend DTOs (ClaimAuditSearchRequest/ClaimAuditSearchResponse/ClaimAuditItem) exactly.
 */

export const CLAIM_AUDIT_SEARCH_TYPES = {
  FileNo: 0,
  PolicyNo: 1,
  IcClaimNo: 2,
} as const

export type ClaimAuditSearchType = (typeof CLAIM_AUDIT_SEARCH_TYPES)[keyof typeof CLAIM_AUDIT_SEARCH_TYPES]

export const CLAIM_AUDIT_SEARCH_TYPE_OPTIONS: { label: string; value: ClaimAuditSearchType }[] = [
  { label: 'File No.', value: CLAIM_AUDIT_SEARCH_TYPES.FileNo },
  { label: 'Policy No.', value: CLAIM_AUDIT_SEARCH_TYPES.PolicyNo },
  { label: 'IC Claim No.', value: CLAIM_AUDIT_SEARCH_TYPES.IcClaimNo },
]

export interface ClaimAuditSearchRequest {
  searchValue: string
  searchType: ClaimAuditSearchType
}

export interface ClaimAuditItem {
  fileNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  memberName: string
  admissionDate: string
  hospitalName: string
  claimedAmount: string
  approvedAmount: string
  deduction: string
  claimStatus: string
  memberCode: string
  claimCodeNo: string
}

export interface ClaimAuditSearchResponse {
  records: ClaimAuditItem[]
}
