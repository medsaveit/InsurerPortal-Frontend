/**
 * Pre-Auth Status search filter form.
 * Provides cascading dropdowns and date pickers.
 * Replicates legacy filter UI: Company → RO → BODO (optional for INSBO).
 */

import type { FormEvent } from 'react'
import { CustomSelect, Icon } from '@/core/components/ui'
import type { PreAuthFiltersResponse } from '@/core/models/claims/preAuth'
import type { PreAuthSearchState } from '@/core/hooks/claims/usePreAuthSearch'
import styles from './PreAuthFilterBar.module.css'

interface PreAuthFilterBarProps {
  filters: PreAuthFiltersResponse | null
  isLoading: boolean
  isLoadingBranchOffices?: boolean
  state: PreAuthSearchState
  errors: Record<string, string | undefined>
  onFromDateChange: (date: string) => void
  onToDateChange: (date: string) => void
  onCompanyChange: (code: string) => void
  onRegionalOfficeChange: (code: string) => void
  onBranchOfficeChange: (code: string) => void
  onSearch: (event: FormEvent) => void
  onExport: () => void
  isSearching: boolean
}

export function PreAuthFilterBar({
  filters,
  isLoading,
  isLoadingBranchOffices = false,
  state,
  errors,
  onFromDateChange,
  onToDateChange,
  onCompanyChange,
  onRegionalOfficeChange,
  onBranchOfficeChange,
  onSearch,
  onExport,
  isSearching,
}: PreAuthFilterBarProps) {
  const showBranchOffices = ['INSRO', 'INSDO', 'INSBO'].includes(filters?.loginType ?? '')
  const requireBranchOffice = filters?.loginType === 'INSBO'

  return (
    <form className={styles.card} onSubmit={onSearch}>
      <div className={styles.row}>
        <label className={`${styles.field} ${errors['companyCode'] ? styles.error : ''}`}>
          <span>Insurance Company</span>
          <CustomSelect
            options={filters?.companies || []}
            value={state.companyCode}
            onChange={onCompanyChange}
            placeholder="Select Company"
            disabled={isLoading || isSearching}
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
          <label
            className={`${styles.field} ${requireBranchOffice && errors['branchOfficeCode'] ? styles.error : ''}`}
          >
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
          <button type="button" className={styles.success} onClick={onExport} disabled={isLoading || isSearching}>
            <Icon name="download" size={17} />
            Export Excel
          </button>
        </div>
      </div>
    </form>
  )
}
