/**
 * mockSecurityApi.ts - Implementation mock de ISecurityApi.
 *
 * Simule les endpoints /function/generate-password et /function/generate-2fa
 * de facon independante (utile si le backend les expose en standalone).
 */
import type { ISecurityApi } from '@/services/api/securityApi'
import type { PasswordGenerationResponse, TwoFactorGenerationResponse } from '@/types'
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
export const mockSecurityApi: ISecurityApi = {
  async generatePassword(_username: string): Promise<PasswordGenerationResponse> {
    await delay(400)
    const password = generatePassword()
    return { password, qr_code: qrUrl(password), qrCode: qrUrl(password) }
  },
  async generate2FA(_username: string): Promise<TwoFactorGenerationResponse> {
    await delay(400)
    const secret = generateTotpSecret()
    const otpauth = `otpauth://totp/MSPR4:${encodeURIComponent(_username)}?secret=${secret}&issuer=MSPR4`
    return { secret, qr_code: qrUrl(otpauth), qrCode: qrUrl(otpauth) }
  },
  async checkHealth(): Promise<{ status: string }> {
    await delay(100)
    return { status: 'ok' }
  },
}