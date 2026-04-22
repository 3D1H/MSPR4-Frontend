<template>
  <div class="min-h-screen bg-slate-50 flex flex-col">
    <!-- Header -->
    <header class="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div class="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2 text-indigo-600 font-bold text-lg tracking-tight">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
          <span>MSPR4</span>
        </RouterLink>
        <span
          v-if="useMocks"
          class="text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-1 rounded-full border border-amber-200"
        >
          Mock actif
        </span>
        <span v-else class="text-xs text-gray-400 font-medium uppercase tracking-widest">Live</span>
      </div>
    </header>
    <!-- Contenu principal -->
    <main class="flex-1 max-w-lg mx-auto w-full px-4 py-8">
      <slot />
    </main>
    <!-- Footer -->
    <footer class="text-center text-xs text-gray-300 py-4 border-t border-gray-100">
      MSPR4 &mdash; Demonstration securite &bull; Mode {{ useMocks ? 'mock' : 'backend reel' }}
    </footer>
  </div>
</template>
<script setup lang="ts">
const useMocks = import.meta.env.VITE_USE_MOCKS !== 'false'
</script>