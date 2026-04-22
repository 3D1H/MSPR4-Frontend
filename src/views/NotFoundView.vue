<template>
  <AppLayout>
    <div class="flex flex-col items-center gap-6 text-center py-12">
      <div class="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center shadow-sm">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0015.803 15.803z"/>
        </svg>
      </div>
      <div>
        <p class="text-5xl font-black text-gray-200 mb-2">404</p>
        <h1 class="text-xl font-bold text-gray-900">Page introuvable</h1>
        <p class="text-sm text-gray-400 mt-2">La page que vous cherchez n'existe pas.</p>
      </div>
      <BaseButton @click="$router.push('/')">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
        Retour a l'accueil
      </BaseButton>
    </div>
  </AppLayout>
</template>
<script setup lang="ts">
import AppLayout from '@/components/AppLayout.vue'
import BaseButton from '@/components/BaseButton.vue'
</script>