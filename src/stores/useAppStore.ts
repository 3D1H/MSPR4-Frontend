/**
 * useAppStore.ts - Store global Pinia.
 *
 * Orchestre le flux utilisateur complet :
 *   creation compte -> affichage QR -> authentification -> gestion expiration
 *
 * Regles :
 *  - Les vues n'appellent JAMAIS les services directement
 *  - Toutes les transitions de routes sont gerees ici
 *  - Le token JWT est persiste dans le sessionStorage via le client HTTP
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api, clearAuthToken } from '@/services'
import { useRouter } from 'vue-router'
import { useToast } from '@/app/useToast'
import type {
  UserCreationRequest,
  UserCreationResponse,
  AuthenticationRequest,
  AuthResult,
} from '@/types'
export const useAppStore = defineStore('app', () => {
  const router = useRouter()
  const toast  = useToast()
  // ── Etat ─────────────────────────────────────────────────────────────────
  const currentUser = ref<UserCreationResponse | null>(null)
  const authResult  = ref<AuthResult | null>(null)
  const isLoading   = ref(false)
  const error       = ref<string | null>(null)
  /** Indique si l'utilisateur est actuellement authentifie */
  const isAuthenticated = computed(
    () => authResult.value?.status === 'success',
  )
  // ── Actions ──────────────────────────────────────────────────────────────
  /**
   * Cree un utilisateur et redirige vers la page QR.
   * Appelle POST /function/create-user (mock ou reel selon VITE_USE_MOCKS).
   */
  async function createUser(request: UserCreationRequest): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const response = await api.user.createUser(request)
      currentUser.value = response
      toast.show('Compte cree avec succes !', 'success')
      await router.push('/qr-display')
    } catch (e: unknown) {
      error.value = extractMessage(e)
      toast.show(error.value, 'error')
    } finally {
      isLoading.value = false
    }
  }
  /**
   * Authentifie l'utilisateur.
   * Gere trois scenarios : succes, erreur, expiration.
   * Appelle POST /function/authenticate (mock ou reel selon VITE_USE_MOCKS).
   * En mode reel, le token JWT est automatiquement stocke par authApi.
   */
  async function authenticate(request: AuthenticationRequest): Promise<void> {
    isLoading.value = true
    error.value = null
    authResult.value = null
    try {
      const response = await api.auth.authenticate(request)
      if ('expired' in response && response.expired) {
        authResult.value = { status: 'expired', reason: response.reason }
        toast.show('Identifiants expires — relancez le processus.', 'warning')
        await router.push('/expired')
        return
      }
      if ('success' in response) {
        if (response.success && response.token) {
          authResult.value = { status: 'success', token: response.token }
          toast.show('Authentification reussie !', 'success')
          // Note : le token est deja stocke dans sessionStorage par authApi (mode reel)
          // En mode mock, on le stocke ici pour coherence
          if (import.meta.env.VITE_USE_MOCKS !== 'false') {
            sessionStorage.setItem('auth_token', response.token)
          }
        } else {
          authResult.value = {
            status: 'error',
            message: response.message ?? 'Identifiants incorrects.',
          }
        }
      }
    } catch (e: unknown) {
      error.value = extractMessage(e)
      toast.show(error.value, 'error')
    } finally {
      isLoading.value = false
    }
  }
  /**
   * Deconnecte l'utilisateur, nettoie le token et remet l'app a zero.
   * Redirige vers /create-user pour relancer le flux complet.
   */
  async function resetFlow(): Promise<void> {
    currentUser.value = null
    authResult.value  = null
    error.value       = null
    clearAuthToken()
    await router.push('/create-user')
  }
  /** Efface uniquement l'erreur courante */
  function clearError(): void {
    error.value = null
  }
  return {
    // Etat
    currentUser,
    authResult,
    isLoading,
    error,
    isAuthenticated,
    // Actions
    createUser,
    authenticate,
    resetFlow,
    clearError,
  }
})
// ── Utilitaire ─────────────────────────────────────────────────────────────
function extractMessage(e: unknown): string {
  if (typeof e === 'object' && e !== null && 'message' in e) {
    return String((e as { message: unknown }).message)
  }
  return String(e)
}