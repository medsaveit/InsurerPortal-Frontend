/**
 * Type definitions for Pre-Auth Status module.
 * Mirrors backend DTOs exactly to maintain type safety across the boundary.
 */

export interface OptionItem {
  label: string
  value: string
}

export interface BranchOfficeItem extends OptionItem {
  brid: string
}

export interface PreAuthFiltersResponse {
  loginType: string
  companies: OptionItem[]
  regionalOffices: OptionItem[]
  branchOffices: BranchOfficeItem[]
}

export interface PreAuthBranchOfficesResponse {
  branchOffices: BranchOfficeItem[]
}

export interface PreAuthSearchRequest {
  fromDate: string // ISO 8601 format: YYYY-MM-DD
  toDate: string
  regionalOfficeCode: string
  branchOfficeCode: string
}

export interface PreAuthRecordItem {
  fileNo: string
  intimationDate: string
  policyNo: string
  status: string
  empCode: string
  cardNo: string
  patientName: string
  proposerName: string
  approvedAmount: string
  approvedDate: string
  admissionDate: string
  hospitalName: string
  hospitalAddress: string
  disease: string
  codeNo: string
  memberCode: string
  isFurcl: boolean
}

export interface PreAuthSearchResponse {
  status: string
  message?: string
  data: PreAuthRecordItem[]
}

/**
 * Login types that determine filtering behavior and requirement validation.
 * Matches backend PreAuthLoginTypes constants.
 */
export const LOGIN_TYPES = {
  RegionalOffice: 'INSRO',
  DivisionalOffice: 'INSDO',
  BranchOffice: 'INSBO',
  HeadOffice: 'INSHO',
  Provincial: 'INSPR',
} as const

export type LoginType = (typeof LOGIN_TYPES)[keyof typeof LOGIN_TYPES]
