/**
 * services/index.ts - Point d'entree unique de la couche services.
 *
 * La fonction createApiAdapter() lit VITE_USE_MOCKS et retourne soit
 * les implementations mock, soit les vraies implementations HTTP.
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │  Pour brancher le vrai backend :                            │
 * │  1. VITE_USE_MOCKS=false         dans .env                  │
 * │  2. VITE_API_BASE_URL=http://localhost:8000 dans .env        │
 * │  3. Pour OpenFaaS plus tard : changer VITE_API_BASE_URL     │
 * │     et adapter les prefixes /api/* si necessaire.           │
 * └─────────────────────────────────────────────────────────────┘
 *
 * Endpoints backend local FastAPI :
 *   POST /api/generate-password  -> PasswordGenerationResponse
 *   POST /api/generate-2fa       -> TwoFactorGenerationResponse
 *   POST /api/authenticate       -> AuthenticationResponse
 *   GET  /api/health             -> { status: string }
 */
import { authApi }     from './api/authApi'
import { securityApi } from './api/securityApi'
import { mockAuthApi }     from './mocks/mockAuthApi'
import { mockSecurityApi } from './mocks/mockSecurityApi'
import type { IAuthApi }     from './api/authApi'
import type { ISecurityApi } from './api/securityApi'
// Re-export des utilitaires du client pour un acces centralise
export { setAuthToken, clearAuthToken } from './api/client'
export interface ApiAdapter {
  auth:     IAuthApi
  security: ISecurityApi
}
function createApiAdapter(): ApiAdapter {
  const useMocks = import.meta.env.VITE_USE_MOCKS !== 'false'
  if (useMocks) {
    console.info('[API] Mode mock actif — les appels reseau sont simules.')
    return { auth: mockAuthApi, security: mockSecurityApi }
  }
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  if (!baseUrl) {
    console.warn('[API] VITE_API_BASE_URL non defini. Les requetes cibleront http://localhost:8000')
  }
  console.info('[API] Mode backend reel — FastAPI :', baseUrl ?? 'http://localhost:8000')
  return { auth: authApi, security: securityApi }
}
/** Instance unique exportee et utilisee dans toute l'application */
export const api = createApiAdapter()
/** Verifie la disponibilite du backend via GET /api/health */
export async function checkBackendHealth(): Promise<boolean> {
  if (import.meta.env.VITE_USE_MOCKS !== 'false') return true
  try {
    await api.security.checkHealth()
    return true
  } catch {
    return false
  }
}
