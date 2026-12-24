/**
 * Type definitions for Claims MIS module (legacy "CLAIM MIS" page, InsurerPages/ClaimStatus.aspx).
 * Mirrors backend DTOs exactly. Report Type x Claim Type determines which single field
 * of ClaimMisSearchResponse is populated - this mirrors the backend's own discriminated-union shape.
 */

export const CLAIM_MIS_REPORT_TYPE = {
  Detail: 'D',
  Summary: 'S',
  PolicyDump: 'P',
} as const

export type ClaimMisReportType = (typeof CLAIM_MIS_REPORT_TYPE)[keyof typeof CLAIM_MIS_REPORT_TYPE]

export const CLAIM_MIS_CLAIM_TYPE = {
  Received: 'In',
  Approved: 'St',
  Pending: 'Pe',
  ReimbursementIntimation: 'Re',
  Rejection: 'Rep',
} as const

export type ClaimMisClaimType = (typeof CLAIM_MIS_CLAIM_TYPE)[keyof typeof CLAIM_MIS_CLAIM_TYPE]

export interface ClaimMisSearchRequest {
  reportType: ClaimMisReportType
  claimType: ClaimMisClaimType
  fromDate: string // ISO 8601: YYYY-MM-DD
  toDate: string
  regionalOfficeCode: string
  branchOfficeCode: string
  policyNo: string
}

/** Index signature lets claimMisColumns' generic table config read any field by column key. */
export interface ClaimDetailReceivedItem {
  [key: string]: unknown
  empCode: string
  fileNo: string
  claimNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  patientName: string
  proposerName: string
  admissionDate: string
  dischargeDate: string
  status: string
  amountClaimed: string
  amountApproved: string
  approvedDate: string
  utrDate: string
  utrNo: string
  disease: string
  hospital: string
  policyType: string
  policyInceptionDate: string
  claimType: string
}

export interface ClaimDetailApprovedItem {
  [key: string]: unknown
  srNo: number
  fileNo: string
  claimNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  patientName: string
  proposerName: string
  admissionDate: string
  dischargeDate: string
  status: string
  claimAmount: string
  approvedAmount: string
  approvedDate: string
  utrDate: string
  utrNo: string
  disease: string
  hospital: string
  policyType: string
  memberCode: string
  claimCodeNo: string
}

export interface ClaimDetailPendingItem {
  [key: string]: unknown
  srNo: number
  fileNo: string
  claimNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  patientName: string
  proposerName: string
  admissionDate: string
  dischargeDate: string
  status: string
  claimAmount: string
  liabilityAmount: string
  disease: string
  hospital: string
  policyType: string
  memberCode: string
  claimCodeNo: string
}

export interface ClaimDetailReimbursementItem {
  [key: string]: unknown
  srNo: number
  fileNo: string
  claimNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  patientName: string
  proposerName: string
  admissionDate: string
  dischargeDate: string
  status: string
  amountClaimed: string
  amountApproved: string
  approvedDate: string
  utrDate: string
  utrNo: string
  disease: string
  hospital: string
  policyType: string
  policyInceptionDate: string
  claimType: string
}

export interface ClaimDetailRejectionItem {
  [key: string]: unknown
  srNo: number
  fileNo: string
  claimNo: string
  icClaimNo: string
  policyNo: string
  cardNo: string
  patientName: string
  proposerName: string
  admissionDate: string
  dischargeDate: string
  status: string
  amountClaimed: string
  amountApproved: string
  approvedDate: string
  utrDate: string
  utrNo: string
  disease: string
  hospital: string
  policyType: string
  policyInceptionDate: string
  claimType: string
  rejectionReason: string
}

export interface ClaimSummaryItem {
  [key: string]: unknown
  srNo: number
  bodoName: string
  noOfClaims: number
  claimAmount: string
}

export interface ClaimSummaryApprovedItem {
  [key: string]: unknown
  srNo: number
  bodoName: string
  noOfClaims: number
  claimAmount: string
  approveAmount: string
}

export interface ClaimSummaryPendingItem {
  [key: string]: unknown
  srNo: number
  bodoName: string
  noOfClaims: number
  claimAmount: string
  liabilityAmount: string
}

export interface ClaimPolicyDumpItem {
  [key: string]: unknown
  policyStart: string
  policyEnd: string
  fileNo: string
  tpaClaimNo: string
  cardNo: string
  policyNo: string
  patientName: string
  proposerName: string
  relation: string
  age: string
  gender: string
  claimEntryDate: string
  documentsReceivedDate: string
  admissionDate: string
  dischargeDate: string
  status: string
  claimAmount: string
  incurredAmount: string
  deduction: string
  approvedDate: string
  utrNo: string
  utrDate: string
  icd10CodeLevel1: string
  icd10CodeLevel2: string
  icd10CodeLevel3: string
  icd10DescriptionLevel1: string
  icd10DescriptionLevel2: string
  icd10DescriptionLevel3: string
  claimType: string
  disease: string
  hospitalName: string
  hospitalState: string
  hospitalCity: string
  hospitalStatus: string
  rejectionDate: string
  hospitalType: string
  queryRemarks: string
  rejectionReason: string
  deductionRemarks: string
  sumInsured: string
}

/** Exactly one field is populated, matching the request's ReportType + ClaimType combination. */
export interface ClaimMisSearchResponse {
  detailReceived?: ClaimDetailReceivedItem[] | null
  detailApproved?: ClaimDetailApprovedItem[] | null
  detailPending?: ClaimDetailPendingItem[] | null
  detailReimbursement?: ClaimDetailReimbursementItem[] | null
  detailRejection?: ClaimDetailRejectionItem[] | null
  summary?: ClaimSummaryItem[] | null
  summaryApproved?: ClaimSummaryApprovedItem[] | null
  summaryPending?: ClaimSummaryPendingItem[] | null
  policyDump?: ClaimPolicyDumpItem[] | null
}

export interface ClaimMisApiResponse {
  status: string
  message?: string
  data: ClaimMisSearchResponse
}
