/**
 * mockAuthApi.ts - Implementation mock de IAuthApi.
 *
 * Comportement simule :
 *  - username "expired" => credentials expires
 *  - password "wrong"   => erreur d'authentification
 *  - tout autre cas     => succes avec token
 */
import type { IAuthApi } from '@/services/api/authApi'
import type { AuthenticationRequest, AuthenticationResponse, ExpiredCredentialsResponse } from '@/types'
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
export const mockAuthApi: IAuthApi = {
  async authenticate(
    request: AuthenticationRequest,
  ): Promise<AuthenticationResponse | ExpiredCredentialsResponse> {
    await delay(900)
    if (request.username === 'expired') {
      return {
        expired: true,
        reason: 'Vos identifiants ont expire. Veuillez relancer le processus de generation.',
      } satisfies ExpiredCredentialsResponse
    }
    if (request.password === 'wrong') {
      return {
        success: false,
        message: 'Identifiants incorrects ou code 2FA invalide. Verifiez vos informations.',
      } satisfies AuthenticationResponse
    }
    return {
      success: true,
      token: `mock-jwt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      message: 'Authentification reussie.',
    } satisfies AuthenticationResponse
  },
}