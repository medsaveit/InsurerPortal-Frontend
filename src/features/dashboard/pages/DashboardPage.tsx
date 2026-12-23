import { useAuth } from '@/core/auth'
import styles from './DashboardPage.module.css'

export function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className={styles.page}>
      <header className={styles.welcome}>
        <h1>Welcome , {user?.displayName}</h1>
      </header>
    </div>
  )
}
