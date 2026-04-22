<template>
  <AppLayout>
    <LoadingOverlay :visible="store.isLoading" label="Authentification..." />
    <div class="flex flex-col gap-6">
      <div>
        <h1 class="text-xl font-bold text-gray-900">Connexion</h1>
        <p class="text-sm text-gray-400 mt-1">
          Saisissez vos identifiants et le code genere par votre application 2FA.
        </p>
      </div>
      <!-- Succes -->
      <BaseCard v-if="authResult?.status === 'success'" class="flex flex-col items-center gap-4 text-center">
        <div class="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
          <svg class="w-7 h-7 text-green-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <div>
          <p class="font-bold text-green-700 text-lg">Authentification reussie !</p>
          <p class="text-xs text-gray-400 mt-1">Vous etes connecte avec succes.</p>
        </div>
        <div class="w-full bg-gray-50 border border-gray-100 rounded-xl p-3">
          <p class="text-xs text-gray-400 mb-1 text-left">Token JWT</p>
          <code class="text-xs font-mono text-gray-600 break-all select-all">{{ authResult.token }}</code>
        </div>
        <BaseButton variant="secondary" class="w-full" @click="store.resetFlow()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          Recommencer le flux
        </BaseButton>
      </BaseCard>
      <!-- Formulaire -->
      <template v-else>
        <BaseCard>
          <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
            <BaseInput
              v-model="form.username"
              label="Nom d'utilisateur"
              placeholder="alice"
              required
              autocomplete="username"
              :disabled="store.isLoading"
            />
            <BaseInput
              v-model="form.password"
              type="password"
              label="Mot de passe"
              placeholder="votre mot de passe"
              required
              autocomplete="current-password"
              :disabled="store.isLoading"
            />
            <BaseInput
              v-model="form.totpCode"
              label="Code 2FA"
              placeholder="123456"
              required
              autocomplete="one-time-code"
              :disabled="store.isLoading"
            />
            <StatusMessage
              v-if="authResult?.status === 'error'"
              :message="authResult.message"
              type="error"
            />
            <StatusMessage v-if="store.error" :message="store.error" type="error" />
            <BaseButton type="submit" :loading="store.isLoading" class="mt-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
              </svg>
              Se connecter
            </BaseButton>
          </form>
        </BaseCard>
        <!-- Astuce mock -->
        <BaseCard class="bg-amber-50 border-amber-200" v-if="useMocks">
          <p class="text-xs text-amber-700 font-medium mb-2">Scenarios de test disponibles :</p>
          <ul class="text-xs text-amber-600 space-y-1">
            <li><strong>username = expired</strong> &rarr; identifiants expires</li>
            <li><strong>password = wrong</strong> &rarr; erreur d'authentification</li>
            <li>Toute autre combinaison &rarr; succes</li>
          </ul>
        </BaseCard>
      </template>
      <BaseButton variant="ghost" @click="$router.back()">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Retour
      </BaseButton>
    </div>
  </AppLayout>
</template>
<script setup lang="ts">
import { reactive, computed } from 'vue'
import AppLayout from '@/components/AppLayout.vue'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import StatusMessage from '@/components/StatusMessage.vue'
import LoadingOverlay from '@/components/LoadingOverlay.vue'
import { useAppStore } from '@/stores/useAppStore'
const store = useAppStore()
const authResult = computed(() => store.authResult)
const useMocks = import.meta.env.VITE_USE_MOCKS !== 'false'
const form = reactive({ username: '', password: '', totpCode: '' })
async function handleSubmit() {
  await store.authenticate({
    username: form.username.trim(),
    password: form.password,
    totpCode: form.totpCode.trim(),
  })
}
</script>