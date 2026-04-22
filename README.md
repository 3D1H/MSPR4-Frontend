# MSPR4 Frontend

Interface de démonstration de gestion d'identité sécurisée — Vue 3 + Vite + TypeScript + Pinia + Tailwind CSS.

---

## 🚀 Lancer le projet

```bash
# Installer les dépendances
npm install

# Copier l'environnement (mocks activés par défaut)
cp .env.example .env

# Démarrer le serveur de développement
npm run dev
```

Le projet tourne sur [http://localhost:5173](http://localhost:5173).

---

## 🧪 Mode mock (par défaut)

Le fichier `.env` contient :

```env
VITE_USE_MOCKS=true
```

En mode mock :
- **aucun backend n'est nécessaire**
- tous les appels API sont simulés dans `src/services/mocks/`
- des délais réalistes (600–800 ms) sont simulés
- les QR codes sont générés via [quickchart.io](https://quickchart.io) à partir de données factices

### Comportements mock spéciaux (formulaire d'authentification)

| Username | Password | Résultat simulé |
|----------|----------|-----------------|
| `expired` | n'importe lequel | Identifiants expirés → redirection `/expired` |
| n'importe lequel | `wrong` | Erreur d'authentification |
| autre | autre | Succès avec token mock |

---

## 🌐 Brancher le vrai backend OpenFaaS

1. Mettre à jour `.env` :

```env
VITE_USE_MOCKS=false
VITE_API_BASE_URL=https://votre-instance-openfaas.domain
```

2. **C'est tout.** Aucune modification dans les vues, le store ou les composants.

Le switch est géré dans `src/services/index.ts` via `createApiAdapter()`.

---

## 📡 Endpoints OpenFaaS attendus

| Endpoint | Méthode | Fichier service | Description |
|----------|---------|-----------------|-------------|
| `/function/create-user` | `POST` | `src/services/api/userApi.ts` | Crée un utilisateur, génère password + 2FA |
| `/function/generate-password` | `POST` | `src/services/api/securityApi.ts` | Génère un mot de passe sécurisé |
| `/function/generate-2fa` | `POST` | `src/services/api/securityApi.ts` | Génère un secret TOTP + QR code |
| `/function/authenticate` | `POST` | `src/services/api/authApi.ts` | Authentifie avec login + password + TOTP |

### Format des requêtes/réponses

Tous les types sont définis dans `src/types/index.ts`. Les interfaces à respecter côté backend :

```typescript
// POST /function/create-user
body:     { username: string, email: string }
response: { username, temporaryPassword, passwordQrCode, totpSecret, totpQrCode }

// POST /function/authenticate
body:     { username: string, password: string, totpCode: string }
response: { success: boolean, token?: string, message?: string }
       // ou { expired: true, reason: string }
```

---

## 🗂️ Structure du projet

```
src/
├── app/
│   ├── useAsyncState.ts    # Composable générique loading/error/data
│   └── useToast.ts         # Composable notification toast
├── assets/
│   └── main.css            # Tailwind + styles globaux
├── components/
│   ├── AppLayout.vue       # Layout principal (header, max-width, footer)
│   ├── BaseButton.vue      # Bouton réutilisable (variants: primary, secondary, danger, ghost)
│   ├── BaseCard.vue        # Carte arrondie générique
│   ├── BaseInput.vue       # Champ formulaire avec label, hint, erreur
│   ├── LoadingOverlay.vue  # Overlay de chargement plein écran
│   ├── QrCard.vue          # Carte d'affichage QR code + valeur
│   ├── StatusMessage.vue   # Message d'alerte (success, error, warning, info)
│   └── ToastNotification.vue # Toast de notification bas de page
├── router/
│   └── index.ts            # Toutes les routes + 404
├── services/
│   ├── api/
│   │   ├── authApi.ts      # Interface + implémentation réelle auth
│   │   ├── client.ts       # Wrapper fetch HTTP
│   │   ├── securityApi.ts  # Interface + implémentation réelle sécurité
│   │   └── userApi.ts      # Interface + implémentation réelle utilisateur
│   ├── mocks/
│   │   ├── mockAuthApi.ts  # Mock authentification
│   │   └── mockUserApi.ts  # Mock création utilisateur
│   └── index.ts            # createApiAdapter() — switch mock/réel
├── stores/
│   └── useAppStore.ts      # Store Pinia global
├── types/
│   └── index.ts            # Tous les types TypeScript
└── views/
    ├── AuthenticateView.vue
    ├── CreateUserView.vue
    ├── ExpiredCredentialsView.vue
    ├── HomeView.vue
    ├── NotFoundView.vue
    └── QrDisplayView.vue
```

---

## 🔧 Scripts disponibles

```bash
npm run dev        # Serveur de développement
npm run build      # Build de production
npm run preview    # Prévisualiser le build
npm run type-check # Vérification TypeScript
```

---

## 📐 Architecture — Règles importantes

- **Les vues n'appellent jamais `fetch` directement** — elles utilisent uniquement le store ou les services.
- **Le store (`useAppStore`) est le seul orchestrateur** — il appelle `api.*` et gère la navigation.
- **Ajouter un nouvel endpoint** : créer l'interface dans `services/api/`, son mock dans `services/mocks/`, et l'exposer dans `services/index.ts`.

---

## 🧱 Technologies

| Outil | Usage |
|-------|-------|
| Vue 3 + `<script setup>` | Framework UI |
| Vite | Bundler & dev server |
| TypeScript | Typage statique |
| Vue Router 4 | Routing SPA |
| Pinia | State management |
| Tailwind CSS 3 | Styles utilitaires mobile-first |
| quickchart.io | Génération QR codes en mode mock |
