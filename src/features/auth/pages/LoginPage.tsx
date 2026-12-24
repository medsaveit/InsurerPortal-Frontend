import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import medsaveLogo from '@/core/assets/medsave-logo.png'
import { useAuth } from '@/core/auth'
import { LicCustomerLoginForm } from '../components/LicCustomerLoginForm'
import { LicHoLoginForm } from '../components/LicHoLoginForm'
import { MpPowerLoginForm } from '../components/MpPowerLoginForm'
import { PortalLoginForm } from '../components/PortalLoginForm'
import type { LoginSuccessOptions } from '@/core/models/auth/types'
import styles from './LoginPage.module.css'

type TabKey = 'insurer' | 'agent' | 'lic-ho' | 'lic-customer' | 'mp-power'

const tabs: { key: TabKey; label: string }[] = [
  { key: 'insurer', label: 'Insurer' },
  { key: 'agent', label: 'Agent' },
  { key: 'lic-ho', label: 'LIC HO' },
  { key: 'lic-customer', label: 'LIC Customer' },
  { key: 'mp-power', label: 'MP Power' },
]

export function LoginPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [activeTab, setActiveTab] = useState<TabKey>('insurer')
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard'

  if (user) return <Navigate to={redirectTo} replace />

  function handleSuccess(options?: LoginSuccessOptions) {
    if (options?.passwordChangeRequired) {
      navigate('/account/change-password', { replace: true })
      return
    }
    navigate(redirectTo, { replace: true })
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <img src={medsaveLogo} alt="MedSave India" className={styles.logo} />

        <header className={styles.header}>
          <h1>Sign in to your account</h1>
          <p>Choose your portal and enter your credentials.</p>
        </header>

        <div className={styles.tabs} role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'insurer' && <PortalLoginForm portal="Insurer" onSuccess={handleSuccess} />}
        {activeTab === 'agent' && <PortalLoginForm portal="Agent" onSuccess={handleSuccess} />}
        {activeTab === 'lic-ho' && <LicHoLoginForm onSuccess={handleSuccess} />}
        {activeTab === 'lic-customer' && <LicCustomerLoginForm onSuccess={handleSuccess} />}
        {activeTab === 'mp-power' && <MpPowerLoginForm onSuccess={handleSuccess} />}

        <p className={styles.help}>
          Need help? <span className={styles.link}>Contact Support</span>
        </p>
      </div>
    </main>
  )
}
