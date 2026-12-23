import type { ClaimRow } from './types'

const company = 'The Oriental Insurance Company'

export const claimRows: ClaimRow[] = [
  { claimNo: 'CLM/OIC/2627/0231', roCode: '140000', hospitalCode: '141500', company, period: '01 Nov 2026 - 30 Nov 2026', segment: 'Retail', status: 'Settled', amount: 169174 },
  { claimNo: 'CLM/OIC/2627/0932', roCode: '140000', hospitalCode: '141200', company, period: '01 May 2026 - 31 May 2026', segment: 'Retail', status: 'Pending', amount: 236150 },
  { claimNo: 'CLM/MHI/2627/0999', roCode: '270000', hospitalCode: '272800', company, period: '01 Apr 2026 - 30 Nov 2026', segment: 'Group', status: 'Pending', amount: 319330 },
  { claimNo: 'CLM/MHI/2627/1001', roCode: '270000', hospitalCode: '141200', company, period: '01 Apr 2026 - 31 May 2026', segment: 'Group', status: 'Query', amount: 311340 },
]
