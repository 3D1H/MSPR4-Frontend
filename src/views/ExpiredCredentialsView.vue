<template>
  <AppLayout>
    <div class="flex flex-col items-center gap-6 text-center py-6">
      <!-- Icone -->
      <div class="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center shadow-sm">
        <svg class="w-10 h-10 text-red-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
        </svg>
      </div>
      <!-- Texte -->
      <div>
        <h1 class="text-xl font-bold text-gray-900">Identifiants expires</h1>
        <p class="text-sm text-gray-500 mt-2 max-w-xs mx-auto leading-relaxed">
          {{ reason }}
        </p>
      </div>
      <!-- Instructions -->
      <BaseCard class="w-full text-left">
        <h2 class="text-sm font-semibold text-gray-600 mb-3">Que faire ?</h2>
        <ol class="flex flex-col gap-3">
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
            <p class="text-sm text-gray-500">Relancez le processus de creation pour regenerer vos identifiants.</p>
          </li>
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
            <p class="text-sm text-gray-500">Scannez a nouveau les QR codes generes (mot de passe + 2FA).</p>
          </li>
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
            <p class="text-sm text-gray-500">Reconnectez-vous avec vos nouveaux identifiants.</p>
          </li>
        </ol>
      </BaseCard>
      <!-- Actions -->
      <div class="flex flex-col gap-3 w-full">
        <BaseButton @click="store.resetFlow()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          Relancer le processus
        </BaseButton>
        <BaseButton variant="ghost" @click="$router.push('/authenticate')">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
          Retour a la connexion
        </BaseButton>
      </div>
    </div>
  </AppLayout>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import AppLayout from '@/components/AppLayout.vue'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import { useAppStore } from '@/stores/useAppStore'
const store = useAppStore()
const reason = computed(() =>
  store.authResult?.status === 'expired'
    ? store.authResult.reason
    : 'Vos identifiants ont expire. Veuillez relancer le processus.'
)
</script>