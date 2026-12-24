import { useState, type FormEvent } from 'react'
import { ApiError } from '@/core/api'
import { useAuth } from '@/core/auth'
import { Icon } from '@/core/components/ui'
import { loginAgent, loginInsurer, toPortal } from '@/core/services/auth'
import type { LoginSuccessOptions } from '@/core/models/auth/types'
import { Captcha } from './Captcha'
import styles from './LoginForm.module.css'

type FieldErrors = Partial<Record<'loginId' | 'password', string>>

type PortalLoginFormProps = {
  portal: 'Insurer' | 'Agent'
  onSuccess: (options?: LoginSuccessOptions) => void
}

function messageFor(error: unknown) {
  if (error instanceof ApiError && (error.isUnauthorized || error.status === 403)) return error.message
  return 'Sign in failed. Please try again.'
}

export function PortalLoginForm({ portal, onSuccess }: PortalLoginFormProps) {
  const { createSession } = useAuth()
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaRefresh, setCaptchaRefresh] = useState(0)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next: FieldErrors = {}
    if (!loginId.trim()) next.loginId = 'Enter your login ID'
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
      const login = portal === 'Insurer' ? loginInsurer : loginAgent
      const result = await login({ loginId: loginId.trim(), password })
      createSession(result.accessToken, result.expiresAtUtc, {
        loginId: result.userName,
        displayName: result.userName.toUpperCase(),
        portal: toPortal(result.portal),
        group: result.group,
      })
      onSuccess({ passwordChangeRequired: result.passwordChangeRequired })
    } catch (error) {
      setFormError(messageFor(error))
      setPassword('')
      setCaptchaInput('')
      setCaptchaRefresh((n) => n + 1)
      setSubmitting(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="loginId">Login ID</label>
        <div className={`${styles.control} ${errors.loginId ? styles.invalid : ''}`}>
          <Icon name="user" size={18} />
          <input
            id="loginId"
            name="ip-login-id"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Enter your login ID"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            aria-invalid={Boolean(errors.loginId)}
            autoFocus
          />
        </div>
        {errors.loginId && <span className={styles.error}>{errors.loginId}</span>}
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="password">Password</label>
          <span className={styles.link}>Forgot password?</span>
        </div>
        <div className={`${styles.control} ${errors.password ? styles.invalid : ''}`}>
          <Icon name="lock" size={18} />
          <input
            id="password"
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

      <div className={styles.field}>
        <label htmlFor="captcha">Security check (optional for now)</label>
        <div className={styles.captchaRow}>
          <Captcha refreshKey={captchaRefresh} />
          <div className={`${styles.control} ${styles.captchaInput}`}>
            <input
              id="captcha"
              autoComplete="off"
              placeholder="Enter code"
              maxLength={6}
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
            />
          </div>
        </div>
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
