/**
 * userApi.ts - Implementation HTTP reelle pour la gestion utilisateur.
 *
 * Endpoint OpenFaaS : POST /function/create-user
 *
 * Corps de la requete : UserCreationRequest
 * Reponse attendue   : UserCreationResponse
 *
 * Note : cet endpoint ne necessite PAS d'authentification (skipAuth: true).
 * La creation d'un compte est l'etape initiale du flux.
 */
import { apiRequest } from './client'
import type { UserCreationRequest, UserCreationResponse } from '@/types'
export interface IUserApi {
  createUser(request: UserCreationRequest): Promise<UserCreationResponse>
}
export const userApi: IUserApi = {
  createUser(request: UserCreationRequest): Promise<UserCreationResponse> {
    return apiRequest<UserCreationResponse>('/function/create-user', {
      method: 'POST',
      body: request,
      // Pas d'auth requise pour la creation du premier compte
      skipAuth: true,
    })
  },
}