import { createContext } from 'react'
import type { SessionUser } from './types'

export type AuthContextValue = {
  user: SessionUser | null
  createSession: (token: string, expiresAtUtc: string, user: SessionUser) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
