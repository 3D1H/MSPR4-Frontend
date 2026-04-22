/**
 * services/index.ts - Point d'entree unique de la couche services.
 *
 * La fonction createApiAdapter() lit VITE_USE_MOCKS et retourne soit
 * les implementations mock, soit les vraies implementations HTTP.
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │  Pour brancher le vrai backend OpenFaaS :                   │
 * │  1. VITE_USE_MOCKS=false         dans .env                  │
 * │  2. VITE_API_BASE_URL=https://…  dans .env                  │
 * │  3. C'est tout. Aucun changement dans les vues ou le store. │
 * └─────────────────────────────────────────────────────────────┘
 *
 * Endpoints attendus cote OpenFaaS :
 *   POST /function/create-user        -> UserCreationResponse
 *   POST /function/authenticate       -> AuthenticationResponse | ExpiredCredentialsResponse
 *   POST /function/generate-password  -> PasswordGenerationResponse  (optionnel)
 *   POST /function/generate-2fa       -> TwoFactorGenerationResponse (optionnel)
 */
import { userApi }    from './api/userApi'
import { authApi }    from './api/authApi'
import { securityApi } from './api/securityApi'
import { mockUserApi }    from './mocks/mockUserApi'
import { mockAuthApi }    from './mocks/mockAuthApi'
import { mockSecurityApi } from './mocks/mockSecurityApi'
import type { IUserApi }    from './api/userApi'
import type { IAuthApi }    from './api/authApi'
import type { ISecurityApi } from './api/securityApi'
// Re-export des utilitaires du client pour un acces centralise
export { setAuthToken, clearAuthToken } from './api/client'
export interface ApiAdapter {
  user:     IUserApi
  auth:     IAuthApi
  security: ISecurityApi
}
function createApiAdapter(): ApiAdapter {
  const useMocks = import.meta.env.VITE_USE_MOCKS !== 'false'
  if (useMocks) {
    console.info('[API] Mode mock actif — les appels reseau sont simules.')
    return { user: mockUserApi, auth: mockAuthApi, security: mockSecurityApi }
  }
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  if (!baseUrl) {
    console.warn('[API] VITE_API_BASE_URL non defini. Les requetes cibleront http://localhost:8080')
  }
  console.info('[API] Mode backend reel — OpenFaaS :', baseUrl ?? 'http://localhost:8080')
  return { user: userApi, auth: authApi, security: securityApi }
}
/** Instance unique exportee et utilisee dans toute l'application */
export const api = createApiAdapter()