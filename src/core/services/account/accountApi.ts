import { endpoints, http } from '@/core/api'
import type { ChangePasswordInput } from '@/core/models/account/types'

export async function changePassword(input: ChangePasswordInput) {
  await http.post(endpoints.account.changePassword, {
    currentPassword: input.currentPassword,
    newPassword: input.newPassword,
    confirmPassword: input.confirmPassword,
  })
}
