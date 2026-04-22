// ─── Requêtes ────────────────────────────────────────────────────────────────

export interface UserCreationRequest {
  username: string
  email: string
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
  password: string
  qrCode: string
}

export interface TwoFactorGenerationResponse {
  secret: string
  qrCode: string
}

export interface AuthenticationResponse {
  success: boolean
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

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Représente l'état d'authentification après login */
export type AuthResult =
  | { status: 'success'; token: string }
  | { status: 'error'; message: string }
  | { status: 'expired'; reason: string }

