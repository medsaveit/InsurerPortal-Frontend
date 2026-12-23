import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { setAccessToken, setUnauthorizedHandler } from '@/core/api'
import { AuthContext } from './authContext'
import { clearSession, loadSession, saveSession } from './sessionStorage'
import type { SessionUser, StoredSession } from './types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<StoredSession | null>(() => {
    const restored = loadSession()
    if (restored) setAccessToken(restored.token)
    return restored
  })

  const endSession = useCallback(() => {
    clearSession()
    setAccessToken(null)
    setSession(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(endSession)
    return () => setUnauthorizedHandler(null)
  }, [endSession])

  useEffect(() => {
    if (!session) return
    const msLeft = Date.parse(session.expiresAtUtc) - Date.now()
    const timer = setTimeout(endSession, Math.max(msLeft, 0))
    return () => clearTimeout(timer)
  }, [session, endSession])

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      createSession: (token: string, expiresAtUtc: string, user: SessionUser) => {
        const next: StoredSession = { token, expiresAtUtc, user }
        setAccessToken(next.token)
        saveSession(next)
        setSession(next)
      },
      logout: endSession,
    }),
    [session, endSession],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
