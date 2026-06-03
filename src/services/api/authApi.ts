/**
 * authApi.ts - Implementation HTTP pour l'authentification.
 *
 * Endpoint backend local FastAPI : POST /api/authenticate
 *
 * Corps de la requete : AuthenticationRequest { username, password, totpCode }
 * Reponse possible 1 : AuthenticationResponse  { status: 'SUCCESS'|'ERROR'|'EXPIRED', token?, message? }
 * Reponse possible 2 : ExpiredCredentialsResponse { expired: true, reason }
 *
 * Note : skipAuth: true car l'utilisateur n'est pas encore authentifie.
 */
import { apiRequest, setAuthToken } from './client'
import type { AuthenticationRequest, AuthenticationResponse, ExpiredCredentialsResponse } from '@/types'
export interface IAuthApi {
  authenticate(request: AuthenticationRequest): Promise<AuthenticationResponse | ExpiredCredentialsResponse>
}
export const authApi: IAuthApi = {
  async authenticate(
    request: AuthenticationRequest,
  ): Promise<AuthenticationResponse | ExpiredCredentialsResponse> {
    const response = await apiRequest<AuthenticationResponse | ExpiredCredentialsResponse>(
      '/api/authenticate',
      { method: 'POST', body: request, skipAuth: true },
    )
    // Si l'auth reussit, on stocke le token pour les prochaines requetes
    if ('status' in response && response.status === 'SUCCESS' && response.token) {
      setAuthToken(response.token)
    }
    // Compatibilite ancienne forme { success: true }
    if ('success' in response && (response as AuthenticationResponse).success && (response as AuthenticationResponse).token) {
      setAuthToken((response as AuthenticationResponse).token!)
    }
    return response
  },
}