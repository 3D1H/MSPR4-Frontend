/**
 * mockUserApi.ts - Implementation mock de IUserApi.
 * Simule un delai reseau et retourne des donnees realistes.
 * Les QR codes sont generes via quickchart.io a partir de vraies donnees.
 */
import type { IUserApi } from '@/services/api/userApi'
import type { UserCreationRequest, UserCreationResponse } from '@/types'
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
function generatePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$'
  return Array.from({ length: 16 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}
function generateTotpSecret(): string {
  const base32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  return Array.from({ length: 32 }, () => base32[Math.floor(Math.random() * base32.length)]).join('')
}
function qrUrl(content: string): string {
  return `https://quickchart.io/qr?text=${encodeURIComponent(content)}&size=200&margin=1`
}
export const mockUserApi: IUserApi = {
  async createUser(request: UserCreationRequest): Promise<UserCreationResponse> {
    await delay(700)
    const password = generatePassword()
    const totpSecret = generateTotpSecret()
    const otpauthUrl = `otpauth://totp/MSPR4:${encodeURIComponent(request.username)}?secret=${totpSecret}&issuer=MSPR4`
    return {
      username: request.username,
      temporaryPassword: password,
      passwordQrCode: qrUrl(password),
      totpSecret,
      totpQrCode: qrUrl(otpauthUrl),
    }
  },
}