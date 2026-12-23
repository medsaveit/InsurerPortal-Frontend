import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import styles from './NotificationBell.module.css'

export interface Notification {
  id: string
  title: string
  message: string
  timestamp: Date
  read: boolean
  type: 'info' | 'success' | 'warning' | 'error'
}

type NotificationBellProps = {
  notifications?: Notification[]
  onNotificationClick?: (id: string) => void
  onMarkAsRead?: (id: string) => void
  onClearAll?: () => void
}

export function NotificationBell({
  notifications = [],
  onNotificationClick,
  onMarkAsRead,
  onClearAll,
}: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleNotificationClick = (id: string) => {
    onNotificationClick?.(id)
    onMarkAsRead?.(id)
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        type="button"
        className={styles.button}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
        aria-expanded={isOpen}
      >
        <Icon name="notification" size={18} />
        {unreadCount > 0 && <span className={styles.badge}>{unreadCount > 9 ? '9+' : unreadCount}</span>}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.header}>
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button type="button" className={styles.clearBtn} onClick={onClearAll}>
                Clear all
              </button>
            )}
          </div>

          <div className={styles.list}>
            {notifications.length === 0 ? (
              <div className={styles.empty}>
                <Icon name="notification" size={28} />
                <p>No notifications yet</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  className={`${styles.item} ${!notif.read ? styles.unread : ''}`}
                  onClick={() => handleNotificationClick(notif.id)}
                >
                  <div className={`${styles.icon} ${styles[notif.type]}`}>
                    <Icon name={getIconName(notif.type)} size={14} />
                  </div>
                  <div className={styles.content}>
                    <div className={styles.title}>{notif.title}</div>
                    <div className={styles.message}>{notif.message}</div>
                    <div className={styles.time}>{formatTime(notif.timestamp)}</div>
                  </div>
                  {!notif.read && <div className={styles.dot} />}
                </button>
              ))
            )}
          </div>

          {notifications.length > 0 && (
            <div className={styles.footer}>
              <button type="button" className={styles.viewAll}>
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function getIconName(type: 'info' | 'success' | 'warning' | 'error') {
  switch (type) {
    case 'success':
      return 'check'
    case 'warning':
      return 'alert'
    case 'error':
      return 'alert'
    default:
      return 'info'
  }
}
