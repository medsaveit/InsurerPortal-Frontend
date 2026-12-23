import type { IconName } from '@/core/components/ui'

export type KpiTone = 'blue' | 'teal' | 'amber' | 'violet'

export type Kpi = {
  label: string
  value: string
  change: number
  icon: IconName
  tone: KpiTone
}

export type MonthlyPoint = {
  month: string
  received: number
  settled: number
}

export type StatusSlice = {
  label: string
  value: number
  color: string
}

export type ClaimStatus = 'Settled' | 'Pending' | 'Query' | 'Rejected'

export type RecentClaim = {
  claimNo: string
  patient: string
  hospital: string
  amount: number
  status: ClaimStatus
  date: string
}
