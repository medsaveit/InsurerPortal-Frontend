import type { StoredSession } from './types'

const storageKey = 'ip.session'

export function saveSession(session: StoredSession) {
  sessionStorage.setItem(storageKey, JSON.stringify(session))
}

export function clearSession() {
  sessionStorage.removeItem(storageKey)
}

export function loadSession(): StoredSession | null {
  const raw = sessionStorage.getItem(storageKey)
  if (!raw) return null

  try {
    const session = JSON.parse(raw) as StoredSession
    if (Date.parse(session.expiresAtUtc) <= Date.now()) {
      clearSession()
      return null
    }
    return session
  } catch {
    clearSession()
    return null
  }
}
