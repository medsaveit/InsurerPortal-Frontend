import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Toast } from './Toast'
import { ToastContext, type ToastOptions, type ToastType } from './ToastContext'
import styles from './Toast.module.css'

interface ToastItem extends Required<Pick<ToastOptions, 'message'>> {
  id: string
  type: ToastType
  title?: string
  duration: number
  /** Bumped when an identical toast (same type+title+message) is re-triggered, to restart its timer without stacking a duplicate card. */
  nonce: number
}

function dedupeKey(type: ToastType, title: string | undefined, message: string) {
  return `${type}:${title ?? ''}:${message}`
}

const DEFAULT_DURATION: Record<ToastType, number> = {
  success: 3500,
  info: 4000,
  warning: 4500,
  error: 5500,
}

let counter = 0
function nextId() {
  counter += 1
  return `toast-${Date.now()}-${counter}`
}

/**
 * Mounts once at the app root. Provides `useToast()` to every page for
 * consistent, professional validation/error/success notifications,
 * instead of each page rolling its own inline alert box.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const show = useCallback((type: ToastType, options: ToastOptions) => {
    const key = dedupeKey(type, options.title, options.message)
    const id = nextId()

    setToasts((prev) => {
      const existing = prev.find((t) => dedupeKey(t.type, t.title, t.message) === key)
      if (existing) {
        const refreshed: ToastItem = {
          ...existing,
          nonce: existing.nonce + 1,
          duration: options.duration ?? DEFAULT_DURATION[type],
        }
        return [refreshed, ...prev.filter((t) => t.id !== existing.id)].slice(0, 4)
      }

      const toast: ToastItem = {
        id,
        type,
        title: options.title,
        message: options.message,
        duration: options.duration ?? DEFAULT_DURATION[type],
        nonce: 0,
      }
      return [toast, ...prev].slice(0, 4)
    })

    return id
  }, [])

  const value = useMemo(
    () => ({
      show,
      success: (message: string, title?: string) => show('success', { message, title }),
      error: (message: string, title?: string) => show('error', { message, title }),
      warning: (message: string, title?: string) => show('warning', { message, title }),
      info: (message: string, title?: string) => show('info', { message, title }),
      dismiss,
    }),
    [show, dismiss],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className={styles.viewport} aria-live="polite">
          {toasts.map((t) => (
            <Toast
              key={t.id}
              id={t.id}
              type={t.type}
              title={t.title}
              message={t.message}
              duration={t.duration}
              nonce={t.nonce}
              onDismiss={dismiss}
            />
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}
