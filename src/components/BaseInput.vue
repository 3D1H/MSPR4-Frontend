<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" :for="inputId" class="text-sm font-medium text-gray-700">
      {{ label }} <span v-if="required" class="text-red-400">*</span>
    </label>
    <input
      :id="inputId"
      v-bind="$attrs"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :autocomplete="autocomplete"
      class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:opacity-50"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="hint" class="text-xs text-gray-400">{{ hint }}</p>
    <p v-if="errorMessage" class="text-xs text-red-500">{{ errorMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  type?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  hint?: string
  errorMessage?: string
  autocomplete?: string
  id?: string
}>(), {
  type: 'text',
})

defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const inputId = computed(() => props.id ?? `input-${Math.random().toString(36).slice(2)}`)
</script>

