<template>
  <BaseCard class="flex flex-col items-center gap-4 text-center">
    <!-- Titre -->
    <div class="flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
      <svg v-if="iconName === 'key'" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
      </svg>
      <svg v-else-if="iconName === 'phone'" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
      <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
      <span>{{ title }}</span>
    </div>
    <!-- Image QR Code -->
    <div class="rounded-2xl overflow-hidden border border-gray-100 bg-white p-3 shadow-sm">
      <img
        v-if="qrUrl"
        :src="qrUrl"
        :alt="`QR Code - ${title}`"
        class="w-48 h-48 object-contain"
        loading="lazy"
      />
      <div v-else class="w-48 h-48 bg-gray-100 flex items-center justify-center rounded-xl text-gray-300 text-xs">
        Pas de QR code
      </div>
    </div>
    <!-- Valeur copiable -->
    <div v-if="secretValue" class="w-full">
      <p class="text-xs text-gray-400 mb-1.5">Valeur</p>
      <div class="relative">
        <code class="block bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-xs font-mono text-gray-700 break-all select-all text-left pr-10">
          {{ secretValue }}
        </code>
        <button
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition"
          title="Copier"
          @click="copy"
        >
          <svg v-if="!copied" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          <svg v-else class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </button>
      </div>
    </div>
    <p v-if="description" class="text-xs text-gray-400 leading-relaxed">{{ description }}</p>
  </BaseCard>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from './BaseCard.vue'
const props = defineProps<{
  title: string
  qrUrl?: string
  secretValue?: string
  description?: string
  iconName?: 'key' | 'phone' | 'shield'
}>()
const copied = ref(false)
async function copy() {
  if (!props.secretValue) return
  await navigator.clipboard.writeText(props.secretValue)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>