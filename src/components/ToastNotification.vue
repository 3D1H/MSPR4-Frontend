<template>
  <Transition name="toast">
    <div
      v-if="toast.visible.value"
      :class="['fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg text-sm font-semibold max-w-sm w-[calc(100%-2rem)]', typeClasses]"
      role="status"
    >
      <component :is="iconComponent" class="w-4 h-4 flex-shrink-0" />
      <span>{{ toast.message.value }}</span>
    </div>
  </Transition>
</template>
<script setup lang="ts">
import { computed, h } from 'vue'
import { useToast } from '@/app/useToast'
const toast = useToast()
const typeClasses = computed(() => ({
  success: 'bg-green-600 text-white',
  error:   'bg-red-600 text-white',
  warning: 'bg-amber-400 text-amber-900',
  info:    'bg-gray-900 text-white',
}[toast.type.value]))
const icons = {
  success: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M5 13l4 4L19 7' })),
  error: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M6 18L18 6M6 6l12 12' })),
  warning: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' })),
  info: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })),
}
const iconComponent = computed(() => icons[toast.type.value])
</script>
<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.25s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 0.75rem); }
</style>