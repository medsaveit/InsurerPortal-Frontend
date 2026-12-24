const API_BASE = '/api/v1' as const



// Auth endpoints
export const AUTH_INSURER_LOGIN = `${API_BASE}/auth/insurer/login`
export const AUTH_AGENT_LOGIN = `${API_BASE}/auth/agent/login`
export const AUTH_LIC_HO_LOGIN = `${API_BASE}/auth/lic-ho/login`
export const AUTH_LIC_CUSTOMER_LOGIN = `${API_BASE}/auth/lic-customer/login`
export const AUTH_MP_POWER_LOGIN = `${API_BASE}/auth/mp-power/login`
export const AUTH_MP_POWER_OTP_VERIFY = `${API_BASE}/auth/mp-power/otp/verify`
export const AUTH_MP_POWER_OTP_RESEND = `${API_BASE}/auth/mp-power/otp/resend`
export const AUTH_LOGOUT = `${API_BASE}/auth/logout`

// Account endpoints
export const ACCOUNT_CHANGE_PASSWORD = `${API_BASE}/account/change-password`

// Health endpoints
export const HEALTH_READY = `${API_BASE}/health/ready`
export const HEALTH_LIVE = `${API_BASE}/health/live`

// Claims endpoints
export const CLAIMS_PRE_AUTH_FILTERS = `${API_BASE}/claims/pre-auth/filters`
export const CLAIMS_PRE_AUTH_BRANCH_OFFICES = `${API_BASE}/claims/pre-auth/branch-offices`
export const CLAIMS_PRE_AUTH_SEARCH = `${API_BASE}/claims/pre-auth/search`
export const CLAIMS_PRE_AUTH_EXPORT = `${API_BASE}/claims/pre-auth/export`
export const CLAIMS_AUDIT_SEARCH = `${API_BASE}/claims/pre-auth/audit/search`

// Claims MIS endpoints
export const CLAIMS_MIS_FILTERS = `${API_BASE}/claims/mis/filters`
export const CLAIMS_MIS_BRANCH_OFFICES = `${API_BASE}/claims/mis/branch-offices`
export const CLAIMS_MIS_SEARCH = `${API_BASE}/claims/mis/search`

// Grouped for convenience
export const endpoints = {
  auth: {
    insurerLogin: AUTH_INSURER_LOGIN,
    agentLogin: AUTH_AGENT_LOGIN,
    licHoLogin: AUTH_LIC_HO_LOGIN,
    licCustomerLogin: AUTH_LIC_CUSTOMER_LOGIN,
    mpPowerLogin: AUTH_MP_POWER_LOGIN,
    mpPowerOtpVerify: AUTH_MP_POWER_OTP_VERIFY,
    mpPowerOtpResend: AUTH_MP_POWER_OTP_RESEND,
    logout: AUTH_LOGOUT,
  },
  account: {
    changePassword: ACCOUNT_CHANGE_PASSWORD,
  },
  claims: {
    preAuthFilters: CLAIMS_PRE_AUTH_FILTERS,
    preAuthBranchOffices: CLAIMS_PRE_AUTH_BRANCH_OFFICES,
    preAuthSearch: CLAIMS_PRE_AUTH_SEARCH,
    preAuthExport: CLAIMS_PRE_AUTH_EXPORT,
    misFilters: CLAIMS_MIS_FILTERS,
    misBranchOffices: CLAIMS_MIS_BRANCH_OFFICES,
    misSearch: CLAIMS_MIS_SEARCH,
  },
  health: {
    ready: HEALTH_READY,
    live: HEALTH_LIVE,
  },
} as const
