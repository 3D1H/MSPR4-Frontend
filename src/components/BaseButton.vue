<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-5 py-3 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 w-full',
      variantClasses,
      (disabled || loading) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
    ]"
    v-bind="$attrs"
  >
    <span v-if="loading" class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}>(), {
  variant: 'primary',
  type: 'button',
  disabled: false,
  loading: false,
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':   return 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500'
    case 'secondary': return 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus:ring-primary-400'
    case 'danger':    return 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400'
    case 'ghost':     return 'bg-transparent text-gray-500 hover:bg-gray-100 focus:ring-gray-300'
    default:          return ''
  }
})
</script>

