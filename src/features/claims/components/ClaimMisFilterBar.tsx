/**
 * Claims MIS search filter form.
 * Uses CustomSelect dropdowns for all selectable fields (Report Type, Claim Type, Regional Office, Branch Office),
 * matching the PreAuth filter bar pattern exactly. Policy No. text input shown only for Policy Dump report.
 */

import type { FormEvent } from 'react'
import { CustomSelect, Icon } from '@/core/components/ui'
import type { PreAuthFiltersResponse } from '@/core/models/claims/preAuth'
import { CLAIM_MIS_CLAIM_TYPE, CLAIM_MIS_REPORT_TYPE, type ClaimMisClaimType, type ClaimMisReportType } from '@/core/models/claims/claimMis'
import type { ClaimMisSearchState } from '@/core/hooks/claims/useClaimMisSearch'
import styles from './ClaimMisFilterBar.module.css'

const REPORT_TYPE_OPTIONS: { value: ClaimMisReportType; label: string }[] = [
  { value: CLAIM_MIS_REPORT_TYPE.Detail, label: 'Claims Detail' },
  { value: CLAIM_MIS_REPORT_TYPE.Summary, label: 'Claims Summary' },
  { value: CLAIM_MIS_REPORT_TYPE.PolicyDump, label: 'Claims Dump By Policy No.' },
]

const CLAIM_TYPE_OPTIONS: { value: ClaimMisClaimType; label: string }[] = [
  { value: CLAIM_MIS_CLAIM_TYPE.Received, label: 'Claims Received' },
  { value: CLAIM_MIS_CLAIM_TYPE.Approved, label: 'Claims Approved' },
  { value: CLAIM_MIS_CLAIM_TYPE.Pending, label: 'Claims Pending' },
  { value: CLAIM_MIS_CLAIM_TYPE.ReimbursementIntimation, label: 'Reimbursement Intimation' },
  { value: CLAIM_MIS_CLAIM_TYPE.Rejection, label: 'Rejection' },
]

interface ClaimMisFilterBarProps {
  filters: PreAuthFiltersResponse | null
  isLoading: boolean
  isLoadingBranchOffices?: boolean
  state: ClaimMisSearchState
  errors: Record<string, string | undefined>
  onCompanyChange: (code: string) => void
  onReportTypeChange: (value: ClaimMisReportType) => void
  onClaimTypeChange: (value: ClaimMisClaimType) => void
  onFromDateChange: (date: string) => void
  onToDateChange: (date: string) => void
  onRegionalOfficeChange: (code: string) => void
  onBranchOfficeChange: (code: string) => void
  onPolicyNoChange: (value: string) => void
  onSearch: (event: FormEvent) => void
  isSearching: boolean
}

export function ClaimMisFilterBar({
  filters,
  isLoading,
  isLoadingBranchOffices = false,
  state,
  errors,
  onCompanyChange,
  onReportTypeChange,
  onClaimTypeChange,
  onFromDateChange,
  onToDateChange,
  onRegionalOfficeChange,
  onBranchOfficeChange,
  onPolicyNoChange,
  onSearch,
  isSearching,
}: ClaimMisFilterBarProps) {
  const showBranchOffices = ['INSRO', 'INSDO', 'INSBO'].includes(filters?.loginType ?? '')
  const requireBranchOffice = filters?.loginType === 'INSBO'
  const isPolicyDump = state.reportType === CLAIM_MIS_REPORT_TYPE.PolicyDump

  return (
    <form className={styles.card} onSubmit={onSearch}>
      <div className={styles.row}>
        <label className={`${styles.field} ${errors['companyCode'] ? styles.error : ''}`}>
          <span>Insurance Company</span>
          <CustomSelect
            options={filters?.companies || []}
            value={state.companyCode}
            onChange={onCompanyChange}
            placeholder="Select Insurance Company"
            disabled={isLoading || isSearching || !filters}
            error={!!errors['companyCode']}
          />
        </label>

        <label className={`${styles.field} ${errors['regionalOfficeCode'] ? styles.error : ''}`}>
          <span>Regional Office</span>
          <CustomSelect
            options={filters?.regionalOffices || []}
            value={state.regionalOfficeCode}
            onChange={onRegionalOfficeChange}
            placeholder="Select Regional Office"
            disabled={isLoading || isSearching || !filters}
            error={!!errors['regionalOfficeCode']}
          />
        </label>

        {showBranchOffices ? (
          <label className={`${styles.field} ${requireBranchOffice && errors['branchOfficeCode'] ? styles.error : ''}`}>
            <span>Branch Office {requireBranchOffice && '*'}</span>
            <CustomSelect
              options={filters?.branchOffices || []}
              value={state.branchOfficeCode}
              onChange={onBranchOfficeChange}
              placeholder={isLoadingBranchOffices ? 'Loading...' : 'Select Branch Office'}
              disabled={isLoading || isSearching || isLoadingBranchOffices || !state.regionalOfficeCode}
              error={requireBranchOffice && !!errors['branchOfficeCode']}
            />
          </label>
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>

      <div className={styles.row}>
        <label className={`${styles.field} ${errors['reportType'] ? styles.error : ''}`}>
          <span>Report Type</span>
          <CustomSelect
            options={REPORT_TYPE_OPTIONS}
            value={state.reportType}
            onChange={(value) => onReportTypeChange(value as ClaimMisReportType)}
            placeholder="Select Report Type"
            disabled={isLoading || isSearching}
            error={!!errors['reportType']}
          />
        </label>

        {!isPolicyDump ? (
          <label className={`${styles.field} ${errors['claimType'] ? styles.error : ''}`}>
            <span>Claim Type</span>
            <CustomSelect
              options={CLAIM_TYPE_OPTIONS}
              value={state.claimType}
              onChange={(value) => onClaimTypeChange(value as ClaimMisClaimType)}
              placeholder="Select Claim Type"
              disabled={isLoading || isSearching}
              error={!!errors['claimType']}
            />
          </label>
        ) : (
          <div className={styles.placeholder} />
        )}

        {isPolicyDump ? (
          <label className={`${styles.field} ${errors['policyNo'] ? styles.error : ''}`}>
            <span>Policy No. *</span>
            <div className={styles.input}>
              <input
                type="text"
                value={state.policyNo}
                onChange={(e) => onPolicyNoChange(e.target.value)}
                placeholder="Enter Policy No."
                disabled={isLoading || isSearching}
              />
            </div>
          </label>
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>

      <div className={styles.rowBottom}>
        <label className={`${styles.field} ${styles.dateField} ${errors['fromDate'] ? styles.error : ''}`}>
          <span>From Date</span>
          <div className={styles.input}>
            <Icon name="calendar" size={17} />
            <input
              type="date"
              value={state.fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              aria-label="From date"
              disabled={isLoading || isSearching}
            />
          </div>
        </label>

        <label className={`${styles.field} ${styles.dateField} ${errors['toDate'] ? styles.error : ''}`}>
          <span>To Date</span>
          <div className={styles.input}>
            <Icon name="calendar" size={17} />
            <input
              type="date"
              value={state.toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              aria-label="To date"
              disabled={isLoading || isSearching}
            />
          </div>
        </label>

        <div className={styles.actions}>
          <button type="submit" className={styles.primary} disabled={isLoading || isSearching}>
            {isSearching ? (
              <>
                <Icon name="refresh" size={17} />
                Searching...
              </>
            ) : (
              <>
                <Icon name="search" size={17} />
                Search
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
