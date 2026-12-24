import { useState, type FormEvent } from 'react'
import { ApiError } from '@/core/api'
import { useAuth } from '@/core/auth'
import { Icon } from '@/core/components/ui'
import { loginMpPower, resendMpPowerOtp, toPortal, verifyMpPowerOtp } from '@/core/services/auth'
import type { LoginSuccessOptions } from '@/core/models/auth/types'
import styles from './LoginForm.module.css'

type LoginFieldErrors = Partial<Record<'loginId' | 'password' | 'companyCode', string>>

type MpPowerLoginFormProps = {
  onSuccess: (options?: LoginSuccessOptions) => void
}

function messageFor(error: unknown) {
  if (error instanceof ApiError && (error.isUnauthorized || error.status === 400)) return error.message
  return 'Sign in failed. Please try again.'
}

export function MpPowerLoginForm({ onSuccess }: MpPowerLoginFormProps) {
  const { createSession } = useAuth()

  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [companyCode, setCompanyCode] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<LoginFieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [challengeId, setChallengeId] = useState<string | null>(null)
  const [maskedMobile, setMaskedMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [resending, setResending] = useState(false)
  const [resendMessage, setResendMessage] = useState('')

  function validateLogin() {
    const next: LoginFieldErrors = {}
    if (!loginId.trim()) next.loginId = 'Enter your login ID'
    if (!password) next.password = 'Enter your password'
    if (!companyCode.trim()) next.companyCode = 'Enter your company code'
    return next
  }

  function applySession(result: {
    accessToken: string | null
    expiresAtUtc: string | null
    userName: string | null
    portal: string | null
    group: string | null
    passwordChangeRequired: boolean
  }) {
    if (!result.accessToken || !result.expiresAtUtc || !result.userName || !result.portal) return
    createSession(result.accessToken, result.expiresAtUtc, {
      loginId: result.userName,
      displayName: result.userName.toUpperCase(),
      portal: toPortal(result.portal),
      group: result.group ?? '',
    })
    onSuccess({ passwordChangeRequired: result.passwordChangeRequired })
  }

  async function handleLoginSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validateLogin()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setFormError('')
    setSubmitting(true)
    try {
      const result = await loginMpPower({
        loginId: loginId.trim(),
        password,
        companyCode: companyCode.trim(),
      })
      if (result.otpRequired && result.challengeId) {
        setChallengeId(result.challengeId)
        setMaskedMobile(result.maskedMobile ?? '')
        setSubmitting(false)
        return
      }
      applySession(result)
    } catch (error) {
      setFormError(messageFor(error))
      setPassword('')
      setSubmitting(false)
    }
  }

  async function handleOtpSubmit(event: FormEvent) {
    event.preventDefault()
    if (!challengeId) return
    if (!otp.trim()) {
      setOtpError('Enter the OTP sent to your mobile')
      return
    }

    setOtpError('')
    setVerifying(true)
    try {
      const result = await verifyMpPowerOtp({ challengeId, code: otp.trim() })
      applySession(result)
    } catch (error) {
      setOtpError(messageFor(error))
      setOtp('')
      setVerifying(false)
    }
  }

  async function handleResend() {
    if (!challengeId) return
    setResendMessage('')
    setResending(true)
    try {
      const result = await resendMpPowerOtp({ challengeId })
      if (result.challengeId) setChallengeId(result.challengeId)
      setOtp('')
      setResendMessage('A new OTP has been sent.')
    } catch (error) {
      setOtpError(messageFor(error))
    } finally {
      setResending(false)
    }
  }

  if (challengeId) {
    return (
      <form className={styles.form} onSubmit={handleOtpSubmit} noValidate>
        <p className={styles.help}>
          Enter the OTP sent to your registered mobile number {maskedMobile && `(${maskedMobile})`}.
        </p>

        <div className={styles.field}>
          <label htmlFor="mpPowerOtp">OTP</label>
          <div className={`${styles.control} ${otpError ? styles.invalid : ''}`}>
            <Icon name="lock" size={18} />
            <input
              id="mpPowerOtp"
              autoComplete="one-time-code"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              aria-invalid={Boolean(otpError)}
              autoFocus
            />
          </div>
          {otpError && <span className={styles.error}>{otpError}</span>}
        </div>

        {resendMessage && <p className={styles.help}>{resendMessage}</p>}

        <button className={styles.submit} type="submit" disabled={verifying}>
          {verifying ? (
            <>
              <span className={styles.spinner} /> Verifying...
            </>
          ) : (
            <>
              Verify OTP <Icon name="arrowRight" size={18} strokeWidth={2.2} />
            </>
          )}
        </button>

        <button type="button" className={styles.textButton} onClick={handleResend} disabled={resending}>
          {resending ? 'Resending...' : 'Resend OTP'}
        </button>
      </form>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleLoginSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="mpPowerLoginId">Login ID</label>
        <div className={`${styles.control} ${errors.loginId ? styles.invalid : ''}`}>
          <Icon name="user" size={18} />
          <input
            id="mpPowerLoginId"
            name="ip-mppower-login-id"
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
        <label htmlFor="mpPowerPassword">Password</label>
        <div className={`${styles.control} ${errors.password ? styles.invalid : ''}`}>
          <Icon name="lock" size={18} />
          <input
            id="mpPowerPassword"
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
        <label htmlFor="companyCode">Company code</label>
        <div className={`${styles.control} ${errors.companyCode ? styles.invalid : ''}`}>
          <Icon name="contact" size={18} />
          <input
            id="companyCode"
            autoComplete="off"
            placeholder="Enter your company code"
            value={companyCode}
            onChange={(e) => setCompanyCode(e.target.value)}
            aria-invalid={Boolean(errors.companyCode)}
          />
        </div>
        {errors.companyCode && <span className={styles.error}>{errors.companyCode}</span>}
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
