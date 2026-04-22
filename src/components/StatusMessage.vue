<template>
  <div
    v-if="message"
    :class="['flex items-start gap-3 rounded-xl px-4 py-3 text-sm font-medium', typeClasses]"
    role="alert"
  >
    <component :is="iconComponent" class="w-4 h-4 flex-shrink-0 mt-0.5" />
    <span>{{ message }}</span>
  </div>
</template>
<script setup lang="ts">
import { computed, h } from 'vue'
const props = withDefaults(defineProps<{
  message?: string | null
  type?: 'success' | 'error' | 'warning' | 'info'
}>(), { type: 'info' })
const typeClasses = computed(() => ({
  success: 'bg-green-50 text-green-800 border border-green-200',
  error:   'bg-red-50 text-red-700 border border-red-200',
  warning: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
  info:    'bg-blue-50 text-blue-800 border border-blue-200',
}[props.type]))
// Icones SVG inline par type
const icons = {
  success: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M5 13l4 4L19 7' })),
  error: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M6 18L18 6M6 6l12 12' })),
  warning: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z' })),
  info: h('svg', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', viewBox: '0 0 24 24' },
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })),
}
const iconComponent = computed(() => icons[props.type])
</script>