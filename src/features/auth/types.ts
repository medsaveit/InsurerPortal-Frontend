export type PortalLoginInput = {
  loginId: string
  password: string
}

export type LicHoLoginResponse = {
  accessToken: string
  expiresAtUtc: string
  userName: string
  portal: string
}

export type PortalLoginResponse = {
  accessToken: string
  expiresAtUtc: string
  userName: string
  portal: string
  group: string
  passwordChangeRequired: boolean
}

export type LicCustomerLoginInput = {
  policyNumber: string
  dateOfBirth: string
}

export type LicCustomerLoginResponse = {
  accessToken: string
  expiresAtUtc: string
  policyNumber: string
  coveredPersonName: string
  portal: string
}

export type MpPowerLoginInput = {
  loginId: string
  password: string
  companyCode: string
}

export type MpPowerLoginResponse = {
  otpRequired: boolean
  challengeId: string | null
  maskedMobile: string | null
  accessToken: string | null
  expiresAtUtc: string | null
  userName: string | null
  portal: string | null
  group: string | null
  passwordChangeRequired: boolean
}

export type MpPowerOtpVerifyInput = {
  challengeId: string
  code: string
}

export type MpPowerOtpResendInput = {
  challengeId: string
}

export type LoginSuccessOptions = {
  passwordChangeRequired?: boolean
}
