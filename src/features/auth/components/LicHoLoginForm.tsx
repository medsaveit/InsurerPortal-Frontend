import { useState, type FormEvent } from 'react'
import { ApiError } from '@/core/api'
import { useAuth } from '@/core/auth'
import { Icon } from '@/core/components/ui'
import { loginLicHo, toPortal } from '@/core/services/auth'
import type { LoginSuccessOptions } from '@/core/models/auth/types'
import styles from './LoginForm.module.css'

type FieldErrors = Partial<Record<'loginId' | 'password', string>>

type LicHoLoginFormProps = {
  onSuccess: (options?: LoginSuccessOptions) => void
}

function messageFor(error: unknown) {
  if (error instanceof ApiError && error.isUnauthorized) return error.message
  return 'Sign in failed. Please try again.'
}

export function LicHoLoginForm({ onSuccess }: LicHoLoginFormProps) {
  const { createSession } = useAuth()
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next: FieldErrors = {}
    if (!loginId.trim()) next.loginId = 'Enter your user ID'
    if (!password) next.password = 'Enter your password'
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
      const result = await loginLicHo({ loginId: loginId.trim(), password })
      createSession(result.accessToken, result.expiresAtUtc, {
        loginId: result.userName,
        displayName: result.userName.toUpperCase(),
        portal: toPortal(result.portal),
        group: 'INSHO',
      })
      onSuccess()
    } catch (error) {
      setFormError(messageFor(error))
      setPassword('')
      setSubmitting(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="licHoLoginId">User ID</label>
        <div className={`${styles.control} ${errors.loginId ? styles.invalid : ''}`}>
          <Icon name="user" size={18} />
          <input
            id="licHoLoginId"
            name="ip-lic-ho-login-id"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Enter your user ID"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            aria-invalid={Boolean(errors.loginId)}
            autoFocus
          />
        </div>
        {errors.loginId && <span className={styles.error}>{errors.loginId}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="licHoPassword">Password</label>
        <div className={`${styles.control} ${errors.password ? styles.invalid : ''}`}>
          <Icon name="lock" size={18} />
          <input
            id="licHoPassword"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
          />
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <Icon name={showPassword ? 'eyeOff' : 'eye'} size={18} />
          </button>
        </div>
        {errors.password && <span className={styles.error}>{errors.password}</span>}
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
