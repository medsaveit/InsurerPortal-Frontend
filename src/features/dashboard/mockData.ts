import type { Kpi, MonthlyPoint, RecentClaim, StatusSlice } from '@/core/models/dashboard/types'

export const dummyKpis: Kpi[] = [
  { label: 'Total Claims', value: '12,480', change: 8.2, icon: 'claim', tone: 'blue' },
  { label: 'Settled Amount', value: '₹ 18.6 Cr', change: 5.4, icon: 'approval', tone: 'teal' },
  { label: 'Pending Pre-Auth', value: '342', change: -3.1, icon: 'preauth', tone: 'amber' },
  { label: 'Policies Enrolled', value: '86,215', change: 12.7, icon: 'policy', tone: 'violet' },
]

export const dummyMonthly: MonthlyPoint[] = [
  { month: 'Jan', received: 820, settled: 640 },
  { month: 'Feb', received: 910, settled: 720 },
  { month: 'Mar', received: 1040, settled: 880 },
  { month: 'Apr', received: 980, settled: 860 },
  { month: 'May', received: 1180, settled: 960 },
  { month: 'Jun', received: 1260, settled: 1090 },
  { month: 'Jul', received: 1210, settled: 1120 },
  { month: 'Aug', received: 1340, settled: 1180 },
]

export const dummyStatus: StatusSlice[] = [
  { label: 'Settled', value: 7420, color: '#12a150' },
  { label: 'Pending', value: 2810, color: '#e8890c' },
  { label: 'Query raised', value: 1530, color: '#3b73f0' },
  { label: 'Rejected', value: 720, color: '#dc3545' },
]

export const dummyClaims: RecentClaim[] = [
  { claimNo: 'CLM-240918-0412', patient: 'Rohit Sharma', hospital: 'Apollo Hospitals, Delhi', amount: 184500, status: 'Settled', date: '18 Aug 2026' },
  { claimNo: 'CLM-240918-0407', patient: 'Neha Verma', hospital: 'Fortis Healthcare, Gurugram', amount: 92300, status: 'Pending', date: '18 Aug 2026' },
  { claimNo: 'CLM-240917-0391', patient: 'Amit Kulkarni', hospital: 'Max Super Speciality, Saket', amount: 256000, status: 'Query', date: '17 Aug 2026' },
  { claimNo: 'CLM-240917-0384', patient: 'Sunita Rao', hospital: 'Manipal Hospital, Bengaluru', amount: 67800, status: 'Settled', date: '17 Aug 2026' },
  { claimNo: 'CLM-240916-0366', patient: 'Imran Khan', hospital: 'Medanta, Gurugram', amount: 143200, status: 'Rejected', date: '16 Aug 2026' },
  { claimNo: 'CLM-240916-0359', patient: 'Pooja Nair', hospital: 'Kokilaben Hospital, Mumbai', amount: 118900, status: 'Pending', date: '16 Aug 2026' },
]
