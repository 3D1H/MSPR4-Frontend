// ─── Requêtes ────────────────────────────────────────────────────────────────

export interface UserCreationRequest {
  username: string
}

export interface AuthenticationRequest {
  username: string
  password: string
  totpCode: string
}

// ─── Réponses ─────────────────────────────────────────────────────────────────

/** Retournée lors de la création d'un utilisateur (génère password + 2FA) */
export interface UserCreationResponse {
  username: string
  /** Mot de passe temporaire en clair (affiché une seule fois) */
  temporaryPassword: string
  /** QR code du mot de passe (data URL ou URL externe) */
  passwordQrCode: string
  /** Secret TOTP brut (base32) */
  totpSecret: string
  /** QR code de configuration 2FA (otpauth:// encodé) */
  totpQrCode: string
}

export interface PasswordGenerationResponse {
  /** Mot de passe généré */
  password: string
  /** QR code du mot de passe (data URL base64 ou URL) */
  qr_code: string
  /** Alias camelCase accepté aussi */
  qrCode?: string
}

export interface TwoFactorGenerationResponse {
  /** Secret TOTP base32 */
  secret: string
  /** QR code TOTP (data URL base64 ou URL) */
  qr_code: string
  /** Alias camelCase accepté aussi */
  qrCode?: string
}

/**
 * Réponse du backend FastAPI pour POST /api/authenticate.
 * Le champ `status` peut valoir 'SUCCESS' | 'ERROR' | 'EXPIRED'.
 * Compatibilité avec l'ancienne forme { success: boolean } maintenue.
 */
export interface AuthenticationResponse {
  /** Nouveau format : 'SUCCESS' | 'ERROR' | 'EXPIRED' */
  status?: 'SUCCESS' | 'ERROR' | 'EXPIRED'
  /** Ancienne forme compatible */
  success?: boolean
  token?: string
  message?: string
}

export interface ExpiredCredentialsResponse {
  expired: true
  reason: string
}

// ─── Erreurs ──────────────────────────────────────────────────────────────────

export interface ApiError {
  code: string
  message: string
  statusCode?: number
}

/** Format d'erreur standard FastAPI (422 Unprocessable Entity, etc.) */
export interface ApiErrorResponse {
  detail: string | { msg: string; type: string; loc: string[] }[]
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Représente l'état d'authentification après login */
export type AuthResult =
  | { status: 'success'; token: string }
  | { status: 'error'; message: string }
  | { status: 'expired'; reason: string }

