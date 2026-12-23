import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import styles from './CustomSelect.module.css'

export interface SelectOption {
  value: string
  label: string
}

export interface CustomSelectProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  error?: boolean
}

export function CustomSelect({
  options,
  value,
  onChange,
  placeholder = 'Select option',
  disabled = false,
  error = false,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedOption = options.find((opt) => opt.value === value)
  const displayLabel = selectedOption?.label || placeholder

  return (
    <div ref={containerRef} className={`${styles.container} ${disabled ? styles.disabled : ''}`}>
      <button
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.open : ''} ${error ? styles.error : ''} ${
          !value ? styles.placeholder : ''
        }`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
      >
        <span className={styles.text}>{displayLabel}</span>
        <span className={styles.iconWrap}>
          <Icon name="down" size={16} />
        </span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`${styles.option} ${option.value === value ? styles.optionActive : ''}`}
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
            >
              <span className={styles.optionLabel}>{option.label}</span>
              {option.value === value && (
                <span className={styles.checkIconWrap}>
                  <Icon name="check" size={14} />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
