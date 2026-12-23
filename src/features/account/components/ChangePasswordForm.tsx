import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { ApiError } from '@/core/api'
import { Icon } from '@/core/components/ui'
import { changePassword } from '@/core/services/account'
import styles from './ChangePasswordForm.module.css'

type FieldErrors = Partial<Record<'currentPassword' | 'newPassword' | 'confirmPassword', string>>

type ChangePasswordFormProps = {
  onSuccess: () => void
}

function fieldErrorsFrom(error: ApiError): FieldErrors {
  const errors = error.errors
  if (!errors) return {}
  return {
    currentPassword: errors.CurrentPassword?.[0],
    newPassword: errors.NewPassword?.[0],
    confirmPassword: errors.ConfirmPassword?.[0],
  }
}

export function ChangePasswordForm({ onSuccess }: ChangePasswordFormProps) {
  const navigate = useNavigate()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next: FieldErrors = {}
    if (!currentPassword) next.currentPassword = 'Enter your current password'
    if (!newPassword) next.newPassword = 'Enter a new password'
    else if (newPassword.length > 16) next.newPassword = 'New password can have at most 16 characters.'
    if (!confirmPassword) next.confirmPassword = 'Confirm your new password'
    else if (confirmPassword !== newPassword) next.confirmPassword = 'Confirm password does not match the new password.'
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
      await changePassword({ currentPassword, newPassword, confirmPassword })
      onSuccess()
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        setErrors(fieldErrorsFrom(error))
      } else {
        setFormError('Could not change your password. Please try again.')
      }
      setSubmitting(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="currentPassword">Current password</label>
        <div className={`${styles.control} ${errors.currentPassword ? styles.invalid : ''}`}>
          <Icon name="lock" size={18} />
          <input
            id="currentPassword"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            aria-invalid={Boolean(errors.currentPassword)}
            autoFocus
          />
        </div>
        {errors.currentPassword && <span className={styles.error}>{errors.currentPassword}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="newPassword">New password</label>
        <div className={`${styles.control} ${errors.newPassword ? styles.invalid : ''}`}>
          <Icon name="password" size={18} />
          <input
            id="newPassword"
            type="password"
            autoComplete="new-password"
            maxLength={16}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            aria-invalid={Boolean(errors.newPassword)}
          />
        </div>
        {errors.newPassword && <span className={styles.error}>{errors.newPassword}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword">Confirm new password</label>
        <div className={`${styles.control} ${errors.confirmPassword ? styles.invalid : ''}`}>
          <Icon name="password" size={18} />
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            maxLength={16}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            aria-invalid={Boolean(errors.confirmPassword)}
          />
        </div>
        {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
      </div>

      {formError && (
        <p className={styles.error} role="alert">
          {formError}
        </p>
      )}

      <div className={styles.actions}>
        <button type="button" className={styles.cancel} onClick={() => navigate('/dashboard')}>
          Cancel
        </button>
        <button className={styles.submit} type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <span className={styles.spinner} /> Saving...
            </>
          ) : (
            'Change password'
          )}
        </button>
      </div>
    </form>
  )
}
