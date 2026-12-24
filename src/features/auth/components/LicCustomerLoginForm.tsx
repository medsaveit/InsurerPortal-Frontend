import { useState, type FormEvent } from 'react'
import { ApiError } from '@/core/api'
import { useAuth } from '@/core/auth'
import { Icon } from '@/core/components/ui'
import { loginLicCustomer, toPortal } from '@/core/services/auth'
import type { LoginSuccessOptions } from '@/core/models/auth/types'
import styles from './LoginForm.module.css'

type FieldErrors = Partial<Record<'policyNumber' | 'dateOfBirth', string>>

type LicCustomerLoginFormProps = {
  onSuccess: (options?: LoginSuccessOptions) => void
}

function messageFor(error: unknown) {
  if (error instanceof ApiError && error.isUnauthorized) return error.message
  return 'Sign in failed. Please try again.'
}

function toDdMmYyyy(dateInputValue: string) {
  const [year, month, day] = dateInputValue.split('-')
  return `${day}${month}${year}`
}

export function LicCustomerLoginForm({ onSuccess }: LicCustomerLoginFormProps) {
  const { createSession } = useAuth()
  const [policyNumber, setPolicyNumber] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next: FieldErrors = {}
    if (!policyNumber.trim()) next.policyNumber = 'Enter your policy number'
    if (!dateOfBirth) next.dateOfBirth = 'Enter your date of birth'
    return next
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setFormError('')
    setSubmitting(true)
    try {
      const result = await loginLicCustomer({
        policyNumber: policyNumber.trim(),
        dateOfBirth: toDdMmYyyy(dateOfBirth),
      })
      createSession(result.accessToken, result.expiresAtUtc, {
        loginId: result.policyNumber,
        displayName: result.coveredPersonName,
        portal: toPortal(result.portal),
        group: 'Customer',
      })
      onSuccess()
    } catch (error) {
      setFormError(messageFor(error))
      setSubmitting(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="policyNumber">Policy number</label>
        <div className={`${styles.control} ${errors.policyNumber ? styles.invalid : ''}`}>
          <Icon name="user" size={18} />
          <input
            id="policyNumber"
            name="ip-policy-number"
            autoComplete="off"
            spellCheck={false}
            placeholder="Enter your policy number"
            value={policyNumber}
            onChange={(e) => setPolicyNumber(e.target.value)}
            aria-invalid={Boolean(errors.policyNumber)}
            autoFocus
          />
        </div>
        {errors.policyNumber && <span className={styles.error}>{errors.policyNumber}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="dateOfBirth">Date of birth</label>
        <div className={`${styles.control} ${errors.dateOfBirth ? styles.invalid : ''}`}>
          <Icon name="lock" size={18} />
          <input
            id="dateOfBirth"
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            aria-invalid={Boolean(errors.dateOfBirth)}
          />
        </div>
        {errors.dateOfBirth && <span className={styles.error}>{errors.dateOfBirth}</span>}
      </div>

      {formError && (
        <p className={styles.error} role="alert">
          {formError}
        </p>
      )}

      <button className={styles.submit} type="submit" disabled={submitting}>
        {submitting ? (
          <>
            <span className={styles.spinner} /> Signing in...
          </>
        ) : (
          <>
            Sign in <Icon name="arrowRight" size={18} strokeWidth={2.2} />
          </>
        )}
      </button>
    </form>
  )
}
