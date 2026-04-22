<template>
  <AppLayout>
    <!-- Aucun utilisateur cree : afficher un lien -->
    <div v-if="!user" class="flex flex-col gap-6 items-center text-center py-10">
      <div class="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
        <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"/>
        </svg>
      </div>
      <div>
        <p class="text-gray-700 font-medium">Aucun utilisateur cree</p>
        <p class="text-gray-400 text-sm mt-1">Commencez par creer un compte pour generer les identifiants.</p>
      </div>
      <BaseButton @click="$router.push('/create-user')">Creer un utilisateur</BaseButton>
    </div>
    <div v-else class="flex flex-col gap-6">
      <!-- En-tete succes -->
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <div>
          <h1 class="text-xl font-bold text-gray-900">Identifiants generes</h1>
          <p class="text-sm text-gray-400 mt-0.5">
            Scannez ces QR codes. Ils ne seront affiches qu'une seule fois.
          </p>
        </div>
      </div>
      <!-- Profil utilisateur -->
      <BaseCard>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-lg uppercase">
            {{ user.username[0] }}
          </div>
          <div>
            <p class="font-semibold text-gray-800">{{ user.username }}</p>
            <p class="text-xs text-green-600 font-medium">Compte cree avec succes</p>
          </div>
        </div>
      </BaseCard>
      <!-- QR Code mot de passe -->
      <QrCard
        title="Mot de passe temporaire"
        icon-name="key"
        :qr-url="user.passwordQrCode"
        :secret-value="user.temporaryPassword"
        description="Scannez ou copiez ce mot de passe. Vous en aurez besoin pour vous connecter."
      />
      <!-- QR Code 2FA -->
      <QrCard
        title="Configuration 2FA (TOTP)"
        icon-name="phone"
        :qr-url="user.totpQrCode"
        :secret-value="user.totpSecret"
        description="Scannez avec Google Authenticator, Aegis ou toute application TOTP compatible."
      />
      <!-- Actions -->
      <div class="flex flex-col gap-3 pb-4">
        <BaseButton @click="$router.push('/authenticate')">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
          </svg>
          Proceder a l'authentification
        </BaseButton>
        <BaseButton variant="ghost" @click="$router.push('/')">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          Accueil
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
import QrCard from '@/components/QrCard.vue'
import { useAppStore } from '@/stores/useAppStore'
const store = useAppStore()
const user = computed(() => store.currentUser)
</script>