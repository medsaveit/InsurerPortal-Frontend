/**
 * Claims Audit search form.
 * Legacy UI: a search-type radio group (File No. / Policy No. / IC Claim No.) plus one text box.
 */

import type { FormEvent } from 'react'
import { Icon } from '@/core/components/ui'
import { CLAIM_AUDIT_SEARCH_TYPE_OPTIONS, type ClaimAuditSearchType } from '@/core/models/claims/claimAudit'
import type { ClaimAuditSearchState } from '@/core/hooks/claims/useClaimAuditSearch'
import styles from './ClaimAuditFilterBar.module.css'

interface ClaimAuditFilterBarProps {
  state: ClaimAuditSearchState
  error?: string
  onSearchTypeChange: (searchType: ClaimAuditSearchType) => void
  onSearchValueChange: (value: string) => void
  onSearch: (event: FormEvent) => void
  isSearching: boolean
}

export function ClaimAuditFilterBar({
  state,
  error,
  onSearchTypeChange,
  onSearchValueChange,
  onSearch,
  isSearching,
}: ClaimAuditFilterBarProps) {
  return (
    <form className={styles.card} onSubmit={onSearch}>
      <div className={styles.row}>
        <div className={styles.radioGroup} role="radiogroup" aria-label="Search by">
          {CLAIM_AUDIT_SEARCH_TYPE_OPTIONS.map((option) => (
            <label key={option.value} className={styles.radio}>
              <input
                type="radio"
                name="claimAuditSearchType"
                checked={state.searchType === option.value}
                onChange={() => onSearchTypeChange(option.value)}
                disabled={isSearching}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>

        <label className={`${styles.field} ${error ? styles.error : ''}`}>
          <div className={styles.input}>
            <Icon name="search" size={17} />
            <input
              type="text"
              value={state.searchValue}
              onChange={(e) => onSearchValueChange(e.target.value)}
              placeholder="Enter File No., Policy No. or IC Claim No."
              aria-label="Search value"
              disabled={isSearching}
            />
          </div>
          {error ? <span className={styles.errorText}>{error}</span> : null}
        </label>

        <div className={styles.actions}>
          <button type="submit" className={styles.primary} disabled={isSearching}>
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
