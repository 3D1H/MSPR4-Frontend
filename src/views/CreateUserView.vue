<template>
  <AppLayout>
    <LoadingOverlay :visible="store.isLoading" label="Generation en cours..." />
    <div class="flex flex-col gap-6">
      <!-- En-tete -->
      <div>
        <h1 class="text-xl font-bold text-gray-900">Creer un compte</h1>
        <p class="text-sm text-gray-400 mt-1">
          Un mot de passe securise et un secret 2FA TOTP seront generes automatiquement.
        </p>
      </div>
      <BaseCard>
        <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <BaseInput
            v-model="form.username"
            label="Nom d'utilisateur"
            placeholder="ex : alice"
            required
            autocomplete="username"
            :disabled="store.isLoading"
          />
          <StatusMessage v-if="store.error" :message="store.error" type="error" />
          <BaseButton type="submit" :loading="store.isLoading" class="mt-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
            Generer les identifiants
          </BaseButton>
        </form>
      </BaseCard>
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
import { reactive } from 'vue'
import AppLayout from '@/components/AppLayout.vue'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import StatusMessage from '@/components/StatusMessage.vue'
import LoadingOverlay from '@/components/LoadingOverlay.vue'
import { useAppStore } from '@/stores/useAppStore'
const store = useAppStore()
const form = reactive({ username: '' })
async function handleSubmit() {
  if (!form.username.trim()) return
  await store.createUser({ username: form.username.trim() })
}
</script>