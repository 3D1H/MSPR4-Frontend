/**
 * client.ts - Client HTTP centralise pour le backend OpenFaaS.
 *
 * Fonctionnalites :
 *  - Base URL configurable via VITE_API_BASE_URL
 *  - Timeout configurable via VITE_API_TIMEOUT (defaut 10s)
 *  - Injection automatique du token Bearer si present dans le sessionStorage
 *  - Normalisation des erreurs en ApiError
 *  - Support Content-Type JSON et headers personnalises
 *
 * Utilisation :
 *   import { apiRequest } from '@/services/api/client'
 *   const data = await apiRequest<MyType>('/function/my-fn', { body: payload })
 */
import type { ApiError } from '@/types'
// ── Configuration ──────────────────────────────────────────────────────────
const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '')
const TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT ?? '10000')
// ── Types ──────────────────────────────────────────────────────────────────
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
export interface RequestOptions {
  method?: HttpMethod
  body?: unknown
  headers?: Record<string, string>
  /** Desactive l'injection automatique du token Bearer */
  skipAuth?: boolean
}
// ── Helpers ────────────────────────────────────────────────────────────────
/** Recupere le token JWT depuis le sessionStorage (stocke apres auth reussie) */
function getAuthToken(): string | null {
  return sessionStorage.getItem('auth_token')
}
/** Stocke le token JWT apres une authentification reussie */
export function setAuthToken(token: string): void {
  sessionStorage.setItem('auth_token', token)
}
/** Supprime le token JWT (deconnexion) */
export function clearAuthToken(): void {
  sessionStorage.removeItem('auth_token')
}
/** Cree un signal AbortController avec timeout */
function createTimeoutSignal(ms: number): AbortSignal {
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}
/** Normalise n'importe quelle erreur en ApiError typee */
function normalizeError(err: unknown, statusCode?: number): ApiError {
  if (typeof err === 'object' && err !== null) {
    const e = err as Record<string, unknown>
    if (typeof e.code === 'string' && typeof e.message === 'string') {
      return e as unknown as ApiError
    }
    if (typeof e.message === 'string') {
      return { code: 'API_ERROR', message: e.message, statusCode }
    }
  }
  if (err instanceof DOMException && err.name === 'AbortError') {
    return { code: 'TIMEOUT', message: `La requete a depasse le delai de ${TIMEOUT_MS}ms.`, statusCode: 408 }
  }
  return { code: 'UNKNOWN', message: String(err), statusCode }
}
// ── Fonction principale ────────────────────────────────────────────────────
/**
 * Effectue une requete HTTP vers le backend OpenFaaS.
 *
 * @param endpoint - Chemin relatif, ex: "/function/authenticate"
 * @param options  - Methode, corps, headers, skipAuth
 * @returns        - La reponse deserialisee en type T
 * @throws         - ApiError en cas d'echec reseau ou HTTP non-2xx
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'POST', body, headers = {}, skipAuth = false } = options
  // Construction des headers
  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...headers,
  }
  // Injection du token Bearer si disponible
  if (!skipAuth) {
    const token = getAuthToken()
    if (token) {
      requestHeaders['Authorization'] = `Bearer ${token}`
    }
  }
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: createTimeoutSignal(TIMEOUT_MS),
    })
  } catch (networkErr) {
    throw normalizeError(networkErr)
  }
  // Reponse non-2xx : extraire le message d'erreur du body
  if (!response.ok) {
    let errorBody: Record<string, unknown> = {}
    try {
      errorBody = await response.json()
    } catch {
      // Body non-JSON : on ignore
    }
    // FastAPI renvoie { detail: string | array } en cas d'erreur
    let errorMessage: string
    if (typeof errorBody.detail === 'string') {
      errorMessage = errorBody.detail
    } else if (Array.isArray(errorBody.detail) && errorBody.detail.length > 0) {
      errorMessage = (errorBody.detail as { msg: string }[]).map(d => d.msg).join(', ')
    } else {
      errorMessage = (errorBody.message as string | undefined) ?? `Erreur HTTP ${response.status} (${response.statusText})`
    }
    throw normalizeError(
      {
        code: errorBody.code ?? 'HTTP_ERROR',
        message: errorMessage,
      },
      response.status,
    )
  }
  // Reponse vide (204 No Content)
  if (response.status === 204) {
    return undefined as unknown as T
  }
  try {
    return (await response.json()) as T
  } catch {
    throw normalizeError({ code: 'PARSE_ERROR', message: 'La reponse du serveur n\'est pas du JSON valide.' })
  }
}