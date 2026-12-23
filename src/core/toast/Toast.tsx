import { useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from '@/core/components/ui'
import type { ToastType } from './ToastContext'
import styles from './Toast.module.css'

export interface ToastCardProps {
  id: string
  type: ToastType
  title?: string
  message: string
  duration: number
  nonce: number
  onDismiss: (id: string) => void
}

const ICONS: Record<ToastType, IconName> = {
  success: 'check',
  error: 'alert',
  warning: 'alert',
  info: 'info',
}

const DEFAULT_TITLES: Record<ToastType, string> = {
  success: 'Success',
  error: 'Something went wrong',
  warning: 'Please check',
  info: 'Notice',
}

export function Toast({ id, type, title, message, duration, nonce, onDismiss }: ToastCardProps) {
  const [leaving, setLeaving] = useState(false)
  const [paused, setPaused] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const close = () => {
    setLeaving(true)
    window.setTimeout(() => onDismiss(id), 180)
  }

  useEffect(() => {
    if (paused) return

    timeoutRef.current = setTimeout(close, duration)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, duration, nonce])

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`${styles.toast} ${styles[type]} ${leaving ? styles.leaving : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className={styles.iconWrap}>
        <Icon name={ICONS[type]} size={18} />
      </span>

      <div className={styles.body}>
        <strong className={styles.title}>{title ?? DEFAULT_TITLES[type]}</strong>
        <p className={styles.message}>{message}</p>
      </div>

      <button type="button" className={styles.close} onClick={close} aria-label="Dismiss notification">
        <Icon name="close" size={14} />
      </button>

      {!paused && (
        <span key={nonce} className={styles.progress} style={{ animationDuration: `${duration}ms` }} />
      )}
    </div>
  )
}
