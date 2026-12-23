export type Portal = 'Insurer' | 'Agent' | 'Lic' | 'MpPower'

export type SessionUser = {
  loginId: string
  displayName: string
  portal: Portal
  group: string
}

export type StoredSession = {
  token: string
  expiresAtUtc: string
  user: SessionUser
}
