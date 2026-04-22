/**
 * authApi.ts - Implementation HTTP reelle pour l'authentification.
 *
 * Endpoint OpenFaaS : POST /function/authenticate
 *
 * Corps de la requete : AuthenticationRequest { username, password, totpCode }
 * Reponse possible 1 : AuthenticationResponse  { success, token?, message? }
 * Reponse possible 2 : ExpiredCredentialsResponse { expired: true, reason }
 *
 * Le backend doit renvoyer un champ "expired: true" pour indiquer l'expiration.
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
      '/function/authenticate',
      { method: 'POST', body: request, skipAuth: true },
    )
    // Si l'auth reussit, on stocke le token pour les prochaines requetes
    if ('success' in response && response.success && response.token) {
      setAuthToken(response.token)
    }
    return response
  },
}