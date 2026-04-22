/// <reference types="vite/client" />
/**
 * Typage fort des variables d'environnement Vite.
 * Toutes les variables VITE_* doivent etre declarees ici.
 */
interface ImportMetaEnv {
  /** Active le mode mock (true par defaut). Passer a "false" pour le vrai backend. */
  readonly VITE_USE_MOCKS: string
  /** URL de base du backend OpenFaaS. Ex: https://faas.mon-domaine.fr */
  readonly VITE_API_BASE_URL: string
  /** Timeout des requetes HTTP en ms (defaut: 10000) */
  readonly VITE_API_TIMEOUT?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}