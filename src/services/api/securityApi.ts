/**
 * securityApi.ts - Implementation HTTP reelle pour la generation de secrets.
 *
 * Ces endpoints sont appeles separement si le backend les expose en standalone.
 * Dans l'architecture actuelle, /function/create-user les appelle en cascade
 * cote serveur et retourne tout en une seule reponse.
 *
 * Ces services sont disponibles pour des cas avances (renouvellement partiel, etc.)
 *
 * Endpoints OpenFaaS :
 *   POST /function/generate-password  -> PasswordGenerationResponse
 *   POST /function/generate-2fa       -> TwoFactorGenerationResponse
 */
import { apiRequest } from './client'
import type { PasswordGenerationResponse, TwoFactorGenerationResponse } from '@/types'
export interface ISecurityApi {
  generatePassword(username: string): Promise<PasswordGenerationResponse>
  generate2FA(username: string): Promise<TwoFactorGenerationResponse>
}
export const securityApi: ISecurityApi = {
  generatePassword(username: string): Promise<PasswordGenerationResponse> {
    return apiRequest<PasswordGenerationResponse>('/function/generate-password', {
      method: 'POST',
      body: { username },
    })
  },
  generate2FA(username: string): Promise<TwoFactorGenerationResponse> {
    return apiRequest<TwoFactorGenerationResponse>('/function/generate-2fa', {
      method: 'POST',
      body: { username },
    })
  },
}