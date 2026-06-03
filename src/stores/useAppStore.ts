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
   * Cree un utilisateur en appelant successivement :
   *   POST /api/generate-password  → mot de passe + QR code
   *   POST /api/generate-2fa       → secret TOTP + QR code
   * Puis redirige vers /qr-display.
   */
  async function createUser(payload: { username: string }): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const [pwdResponse, tfaResponse] = await Promise.all([
        api.security.generatePassword(payload.username),
        api.security.generate2FA(payload.username),
      ])
      currentUser.value = {
        username: payload.username,
        temporaryPassword: pwdResponse.password,
        passwordQrCode:    pwdResponse.qr_code ?? pwdResponse.qrCode ?? '',
        totpSecret:        tfaResponse.secret,
        totpQrCode:        tfaResponse.qr_code ?? tfaResponse.qrCode ?? '',
      }
      toast.show('Identifiants generes avec succes !', 'success')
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
   * Appelle POST /api/authenticate.
   * Le token JWT est automatiquement stocke par authApi en cas de succes.
   */
  async function authenticate(request: AuthenticationRequest): Promise<void> {
    isLoading.value = true
    error.value = null
    authResult.value = null
    try {
      const response = await api.auth.authenticate(request)
      // Cas expiration explicite (champ expired)
      if ('expired' in response && response.expired) {
        authResult.value = { status: 'expired', reason: response.reason }
        toast.show('Identifiants expires — relancez le processus.', 'warning')
        await router.push('/expired')
        return
      }
      if ('status' in response || 'success' in response) {
        const r = response as import('@/types').AuthenticationResponse
        // Nouveau format FastAPI : status = 'SUCCESS' | 'EXPIRED' | 'ERROR'
        const isSuccess = r.status === 'SUCCESS' || r.success === true
        const isExpired = r.status === 'EXPIRED'
        if (isExpired) {
          authResult.value = { status: 'expired', reason: r.message ?? 'Identifiants expires.' }
          toast.show('Identifiants expires — relancez le processus.', 'warning')
          await router.push('/expired')
          return
        }
        if (isSuccess && r.token) {
          authResult.value = { status: 'success', token: r.token }
          toast.show('Authentification reussie !', 'success')
        } else if (isSuccess) {
          // Succes sans token (API sans JWT)
          authResult.value = { status: 'success', token: '' }
          toast.show('Authentification reussie !', 'success')
        } else {
          authResult.value = {
            status: 'error',
            message: r.message ?? 'Identifiants incorrects.',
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