<template>
  <AppLayout>
    <div class="flex flex-col items-center gap-8 text-center py-4">
      <!-- Hero -->
      <div class="flex flex-col items-center gap-4">
        <div class="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center shadow-sm">
          <svg class="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
        </div>
        <div>
          <h1 class="text-2xl font-bold text-gray-900">MSPR4 &mdash; Securite</h1>
          <p class="text-gray-500 text-sm mt-1.5 max-w-xs leading-relaxed mx-auto">
            Demonstration d'un flux de gestion d'identite securise avec mot de passe aleatoire et 2FA TOTP.
          </p>
        </div>
      </div>

      <!-- Badge état backend -->
      <div
        v-if="!useMocks"
        :class="[
          'inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors',
          backendStatus === 'checking' ? 'bg-gray-50 border-gray-200 text-gray-500' :
          backendStatus === 'online'   ? 'bg-green-50 border-green-200 text-green-700' :
                                         'bg-red-50 border-red-200 text-red-700'
        ]"
      >
        <span
          :class="[
            'w-2 h-2 rounded-full',
            backendStatus === 'checking' ? 'bg-gray-400 animate-pulse' :
            backendStatus === 'online'   ? 'bg-green-500' : 'bg-red-500'
          ]"
        />
        <span v-if="backendStatus === 'checking'">Verification du backend...</span>
        <span v-else-if="backendStatus === 'online'">Backend connecte &mdash; FastAPI {{ apiBaseUrl }}</span>
        <span v-else>Backend indisponible &mdash; verifiez que FastAPI tourne sur {{ apiBaseUrl }}</span>
      </div>

      <!-- Badge mode mock -->
      <div
        v-if="useMocks"
        class="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-3 py-1.5 rounded-full"
      >
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        Mode mock actif &mdash; aucun backend requis
      </div>

      <!-- Boutons d'action -->
      <div class="flex flex-col gap-3 w-full max-w-xs">
        <BaseButton @click="$router.push('/create-user')">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
          Creer un utilisateur
        </BaseButton>
        <BaseButton variant="secondary" @click="$router.push('/authenticate')">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
          </svg>
          Se connecter
        </BaseButton>
      </div>
      <!-- Parcours utilisateur -->
      <BaseCard class="w-full text-left">
        <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Parcours complet</h2>
        <ol class="flex flex-col gap-3">
          <li v-for="step in steps" :key="step.n" class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {{ step.n }}
            </span>
            <div>
              <p class="text-sm font-medium text-gray-700">{{ step.title }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ step.desc }}</p>
            </div>
          </li>
        </ol>
      </BaseCard>
    </div>
  </AppLayout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppLayout from '@/components/AppLayout.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseCard from '@/components/BaseCard.vue'
import { checkBackendHealth } from '@/services'

const useMocks = import.meta.env.VITE_USE_MOCKS !== 'false'
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

type BackendStatus = 'checking' | 'online' | 'offline'
const backendStatus = ref<BackendStatus>('checking')

onMounted(async () => {
  if (!useMocks) {
    const ok = await checkBackendHealth()
    backendStatus.value = ok ? 'online' : 'offline'
  }
})

const steps = [
  { n: 1, title: 'Creer un utilisateur', desc: 'Saisir un nom d\'utilisateur.' },
  { n: 2, title: 'Scanner les QR codes', desc: 'Mot de passe temporaire + secret 2FA TOTP.' },
  { n: 3, title: 'S\'authentifier', desc: 'Login + mot de passe + code generee par l\'app TOTP.' },
  { n: 4, title: 'Gerer les expirations', desc: 'Relancer le processus si les identifiants sont expires.' },
]
</script>