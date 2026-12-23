export type ClaimStatus = 'Settled' | 'Pending' | 'Query' | 'Rejected'

export type ClaimSegment = 'Retail' | 'Group'

export type ClaimRow = {
  claimNo: string
  roCode: string
  hospitalCode: string
  company: string
  period: string
  segment: ClaimSegment
  status: ClaimStatus
  amount: number
}
