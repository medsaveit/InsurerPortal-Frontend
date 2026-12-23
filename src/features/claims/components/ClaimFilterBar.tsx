import type { FormEvent } from 'react'
import { CustomSelect, Icon } from '@/core/components/ui'
import styles from './ClaimFilterBar.module.css'

const carrierOptions = [
  { label: 'The Oriental Insurance Company', value: 'oriental' },
  { label: 'New India Assurance', value: 'nia' },
  { label: 'United India Insurance', value: 'uii' },
]

const officeOptions = [
  { label: 'All RO codes', value: 'all' },
  { label: '140000 - Regional Office 1', value: 'ro1' },
  { label: '270000 - Regional Office 2', value: 'ro2' },
]

const classificationOptions = [
  { label: 'BODO-wise', value: 'bodo' },
  { label: 'RO-wise', value: 'ro' },
  { label: 'Hospital-wise', value: 'hospital' },
]

type ClaimFilterBarProps = {
  query: string
  onQueryChange: (value: string) => void
}

export function ClaimFilterBar({ query, onQueryChange }: ClaimFilterBarProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Insurance Carrier</span>
          <CustomSelect options={carrierOptions} value={carrierOptions[0].value} onChange={() => {}} />
        </label>

        <label className={styles.field}>
          <span>Office / Branch</span>
          <CustomSelect options={officeOptions} value={officeOptions[0].value} onChange={() => {}} />
        </label>

        <label className={styles.field}>
          <span>Date Range</span>
          <div className={styles.input}>
            <Icon name="calendar" size={17} />
            <input defaultValue="Nov 01, 2026 - Nov 30, 2026" aria-label="Date range" />
          </div>
        </label>
      </div>

      <div className={`${styles.row} ${styles.rowBottom}`}>
        <label className={styles.field}>
          <span>Classification</span>
          <CustomSelect options={classificationOptions} value={classificationOptions[0].value} onChange={() => {}} />
        </label>

        <label className={`${styles.field} ${styles.grow}`}>
          <span>Smart Search</span>
          <div className={styles.input}>
            <Icon name="search" size={17} />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Claim no, RO, hospital code..."
            />
          </div>
        </label>

        <div className={styles.actions}>
          <button type="submit" className={styles.primary}>
            <Icon name="search" size={17} />
            Run Search
          </button>
          <button type="button" className={styles.success}>
            <Icon name="download" size={17} />
            Download Statement
          </button>
        </div>
      </div>
    </form>
  )
}
