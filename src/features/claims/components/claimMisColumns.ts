/**
 * Column configuration for each of the 9 Claims MIS result shapes (Report Type x Claim Type).
 * A single generic table component renders any shape from its column config, so adding/adjusting
 * a report's columns never requires touching table markup - only this config.
 */

import type { ClaimMisSearchResponse } from '@/core/models/claims/claimMis'

export interface ColumnDef {
  key: string
  label: string
  align?: 'right'
  truncate?: boolean
}

const detailReceivedColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'claimNo', label: 'Claim No.' },
  { key: 'icClaimNo', label: 'IC Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'amountClaimed', label: 'Amount Claimed', align: 'right' },
  { key: 'amountApproved', label: 'Amount Approved', align: 'right' },
  { key: 'approvedDate', label: 'Approved Date' },
  { key: 'utrDate', label: 'UTR Date' },
  { key: 'utrNo', label: 'UTR No.' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospital', label: 'Hospital', truncate: true },
  { key: 'policyType', label: 'Policy Type' },
  { key: 'policyInceptionDate', label: 'Inception Date' },
  { key: 'claimType', label: 'Claim Type' },
  { key: 'empCode', label: 'Emp Code' },
]

const detailApprovedColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'claimNo', label: 'Claim No.' },
  { key: 'icClaimNo', label: 'IC Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
  { key: 'approvedAmount', label: 'Approved Amt', align: 'right' },
  { key: 'approvedDate', label: 'Approved Date' },
  { key: 'utrDate', label: 'UTR Date' },
  { key: 'utrNo', label: 'UTR No.' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospital', label: 'Hospital', truncate: true },
  { key: 'policyType', label: 'Policy Type' },
  { key: 'memberCode', label: 'Member Code' },
  { key: 'claimCodeNo', label: 'Claim Code No.' },
]

const detailPendingColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'claimNo', label: 'Claim No.' },
  { key: 'icClaimNo', label: 'IC Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
  { key: 'liabilityAmount', label: 'Liability Amt', align: 'right' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospital', label: 'Hospital', truncate: true },
  { key: 'policyType', label: 'Policy Type' },
  { key: 'memberCode', label: 'Member Code' },
  { key: 'claimCodeNo', label: 'Claim Code No.' },
]

const detailReimbursementColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'claimNo', label: 'Claim No.' },
  { key: 'icClaimNo', label: 'IC Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'amountClaimed', label: 'Amount Claimed', align: 'right' },
  { key: 'amountApproved', label: 'Amount Approved', align: 'right' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospital', label: 'Hospital', truncate: true },
  { key: 'policyType', label: 'Policy Type' },
  { key: 'policyInceptionDate', label: 'Inception Date' },
  { key: 'claimType', label: 'Claim Type' },
]

const detailRejectionColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'claimNo', label: 'Claim No.' },
  { key: 'icClaimNo', label: 'IC Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'amountClaimed', label: 'Amount Claimed', align: 'right' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospital', label: 'Hospital', truncate: true },
  { key: 'policyType', label: 'Policy Type' },
  { key: 'rejectionReason', label: 'Rejection Reason', truncate: true },
]

const summaryColumns: ColumnDef[] = [
  { key: 'bodoName', label: 'Branch/Divisional Office' },
  { key: 'noOfClaims', label: 'No. of Claims', align: 'right' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
]

const summaryApprovedColumns: ColumnDef[] = [
  { key: 'bodoName', label: 'Branch/Divisional Office' },
  { key: 'noOfClaims', label: 'No. of Claims', align: 'right' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
  { key: 'approveAmount', label: 'Approved Amount', align: 'right' },
]

const summaryPendingColumns: ColumnDef[] = [
  { key: 'bodoName', label: 'Branch/Divisional Office' },
  { key: 'noOfClaims', label: 'No. of Claims', align: 'right' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
  { key: 'liabilityAmount', label: 'Liability Amount', align: 'right' },
]

const policyDumpColumns: ColumnDef[] = [
  { key: 'fileNo', label: 'File No.' },
  { key: 'tpaClaimNo', label: 'TPA Claim No.' },
  { key: 'policyNo', label: 'Policy No.' },
  { key: 'policyStart', label: 'Policy Start' },
  { key: 'policyEnd', label: 'Policy End' },
  { key: 'cardNo', label: 'Card No.' },
  { key: 'patientName', label: 'Patient Name', truncate: true },
  { key: 'proposerName', label: 'Proposer Name', truncate: true },
  { key: 'relation', label: 'Relation' },
  { key: 'age', label: 'Age' },
  { key: 'gender', label: 'Gender' },
  { key: 'claimEntryDate', label: 'Claim Entry Date' },
  { key: 'documentsReceivedDate', label: 'Docs Received Date' },
  { key: 'admissionDate', label: 'Admission Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'status', label: 'Status' },
  { key: 'claimAmount', label: 'Claim Amount', align: 'right' },
  { key: 'incurredAmount', label: 'Incurred Amount', align: 'right' },
  { key: 'deduction', label: 'Deduction', align: 'right' },
  { key: 'approvedDate', label: 'Approved Date' },
  { key: 'utrNo', label: 'UTR No.' },
  { key: 'utrDate', label: 'UTR Date' },
  { key: 'claimType', label: 'Claim Type' },
  { key: 'disease', label: 'Disease', truncate: true },
  { key: 'hospitalName', label: 'Hospital Name', truncate: true },
  { key: 'hospitalState', label: 'Hospital State' },
  { key: 'hospitalCity', label: 'Hospital City' },
  { key: 'hospitalStatus', label: 'Hospital Status' },
  { key: 'hospitalType', label: 'Hospital Type' },
  { key: 'rejectionDate', label: 'Rejection Date' },
  { key: 'rejectionReason', label: 'Rejection Reason', truncate: true },
  { key: 'queryRemarks', label: 'Query Remarks', truncate: true },
  { key: 'deductionRemarks', label: 'Deduction Remarks', truncate: true },
  { key: 'sumInsured', label: 'Sum Insured', align: 'right' },
  { key: 'icd10CodeLevel1', label: 'ICD10 Code L1' },
  { key: 'icd10DescriptionLevel1', label: 'ICD10 Desc L1', truncate: true },
  { key: 'icd10CodeLevel2', label: 'ICD10 Code L2' },
  { key: 'icd10DescriptionLevel2', label: 'ICD10 Desc L2', truncate: true },
  { key: 'icd10CodeLevel3', label: 'ICD10 Code L3' },
  { key: 'icd10DescriptionLevel3', label: 'ICD10 Desc L3', truncate: true },
]

interface TableConfig {
  rows: Record<string, unknown>[]
  columns: ColumnDef[]
}

export function resolveClaimMisTable(response: ClaimMisSearchResponse): TableConfig | null {
  if (response.detailReceived) {
    return { rows: response.detailReceived, columns: detailReceivedColumns }
  }
  if (response.detailApproved) {
    return { rows: response.detailApproved, columns: detailApprovedColumns }
  }
  if (response.detailPending) {
    return { rows: response.detailPending, columns: detailPendingColumns }
  }
  if (response.detailReimbursement) {
    return { rows: response.detailReimbursement, columns: detailReimbursementColumns }
  }
  if (response.detailRejection) {
    return { rows: response.detailRejection, columns: detailRejectionColumns }
  }
  if (response.summary) {
    return { rows: response.summary, columns: summaryColumns }
  }
  if (response.summaryApproved) {
    return { rows: response.summaryApproved, columns: summaryApprovedColumns }
  }
  if (response.summaryPending) {
    return { rows: response.summaryPending, columns: summaryPendingColumns }
  }
  if (response.policyDump) {
    return { rows: response.policyDump, columns: policyDumpColumns }
  }
  return null
}
