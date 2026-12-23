import { Icon } from '@/core/components/ui'
import styles from './ComingSoon.module.css'

export function ComingSoon() {
  return (
    <div className={styles.box}>
      <span className={styles.icon}>
        <Icon name="alert" size={28} />
      </span>
      <h1>This page is coming soon</h1>
      <p>It will be added when this module is migrated.</p>
    </div>
  )
}
