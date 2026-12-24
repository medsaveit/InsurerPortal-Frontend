import { endpoints, http, type ApiSuccess } from '@/core/api'
import type { Portal } from '@/core/auth'
import type {
  LicCustomerLoginInput,
  LicCustomerLoginResponse,
  LicHoLoginResponse,
  MpPowerLoginInput,
  MpPowerLoginResponse,
  MpPowerOtpResendInput,
  MpPowerOtpVerifyInput,
  PortalLoginInput,
  PortalLoginResponse,
} from '@/core/models/auth/types'

export async function loginInsurer({ loginId, password }: PortalLoginInput) {
  const response = await http.post<ApiSuccess<PortalLoginResponse>>(endpoints.auth.insurerLogin, {
    userName: loginId,
    password,
  })
  return response.data
}

export async function loginAgent({ loginId, password }: PortalLoginInput) {
  const response = await http.post<ApiSuccess<PortalLoginResponse>>(endpoints.auth.agentLogin, {
    userName: loginId,
    password,
  })
  return response.data
}

export async function loginLicHo({ loginId, password }: PortalLoginInput) {
  const response = await http.post<ApiSuccess<LicHoLoginResponse>>(endpoints.auth.licHoLogin, {
    userName: loginId,
    password,
  })
  return response.data
}

export async function loginLicCustomer({ policyNumber, dateOfBirth }: LicCustomerLoginInput) {
  const response = await http.post<ApiSuccess<LicCustomerLoginResponse>>(
    endpoints.auth.licCustomerLogin,
    { policyNumber, dateOfBirth },
  )
  return response.data
}

export async function loginMpPower({ loginId, password, companyCode }: MpPowerLoginInput) {
  const response = await http.post<ApiSuccess<MpPowerLoginResponse>>(endpoints.auth.mpPowerLogin, {
    userName: loginId,
    password,
    companyCode,
  })
  return response.data
}

export async function verifyMpPowerOtp({ challengeId, code }: MpPowerOtpVerifyInput) {
  const response = await http.post<ApiSuccess<MpPowerLoginResponse>>(
    endpoints.auth.mpPowerOtpVerify,
    { challengeId, code },
  )
  return response.data
}

export async function resendMpPowerOtp({ challengeId }: MpPowerOtpResendInput) {
  const response = await http.post<ApiSuccess<MpPowerLoginResponse>>(
    endpoints.auth.mpPowerOtpResend,
    { challengeId },
  )
  return response.data
}

export async function logout(): Promise<void> {
  await http.post(endpoints.auth.logout, {})
}

export function toPortal(value: string): Portal {
  if (value === 'Insurer' || value === 'Agent' || value === 'Lic' || value === 'MpPower') return value
  return 'Insurer'
}
