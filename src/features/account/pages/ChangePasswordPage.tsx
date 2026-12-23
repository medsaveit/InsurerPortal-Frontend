import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '@/core/components/ui'
import { ChangePasswordForm } from '../components/ChangePasswordForm'
import styles from './ChangePasswordPage.module.css'

export function ChangePasswordPage() {
  const navigate = useNavigate()
  const [done, setDone] = useState(false)

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <h1>Change password</h1>
          <p>Choose a new password for your account.</p>
        </header>

        {done ? (
          <div className={styles.success}>
            <Icon name="check" size={28} strokeWidth={2.2} />
            <p>Your password has been changed.</p>
            <button className={styles.continueButton} onClick={() => navigate('/dashboard', { replace: true })}>
              Continue to dashboard
            </button>
          </div>
        ) : (
          <ChangePasswordForm onSuccess={() => setDone(true)} />
        )}
      </div>
    </main>
  )
}
