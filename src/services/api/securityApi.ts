/**
 * securityApi.ts - Implementation HTTP pour la generation de secrets.
 *
 * Endpoints backend local FastAPI :
 *   POST /api/generate-password  -> PasswordGenerationResponse
 *   POST /api/generate-2fa       -> TwoFactorGenerationResponse
 *   GET  /api/health             -> { status: string }
 *
 * Pour passer sur OpenFaaS : changer VITE_API_BASE_URL dans .env
 * (les chemins /api/* devront etre adaptes si OpenFaaS utilise /function/*)
 */
import { apiRequest } from './client'
import type { PasswordGenerationResponse, TwoFactorGenerationResponse } from '@/types'
export interface ISecurityApi {
  generatePassword(username: string): Promise<PasswordGenerationResponse>
  generate2FA(username: string): Promise<TwoFactorGenerationResponse>
  checkHealth(): Promise<{ status: string }>
}
export const securityApi: ISecurityApi = {
  generatePassword(username: string): Promise<PasswordGenerationResponse> {
    return apiRequest<PasswordGenerationResponse>('/api/generate-password', {
      method: 'POST',
      body: { username },
      skipAuth: true,
    })
  },
  generate2FA(username: string): Promise<TwoFactorGenerationResponse> {
    return apiRequest<TwoFactorGenerationResponse>('/api/generate-2fa', {
      method: 'POST',
      body: { username },
      skipAuth: true,
    })
  },
  checkHealth(): Promise<{ status: string }> {
    return apiRequest<{ status: string }>('/api/health', {
      method: 'GET',
      skipAuth: true,
    })
  },
}