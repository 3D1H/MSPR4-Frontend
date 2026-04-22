/**
 * useAsyncState.ts — Composable générique pour gérer les états loading / error / data.
 *
 * Utilisation :
 *   const { data, isLoading, error, execute } = useAsyncState(() => api.user.createUser(req))
 */
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { ApiError } from '@/types'

export interface AsyncState<T> {
  data: Ref<T | null>
  isLoading: Ref<boolean>
  error: Ref<ApiError | null>
  execute: (...args: unknown[]) => Promise<T | null>
  reset: () => void
}

export function useAsyncState<T>(fn: (...args: unknown[]) => Promise<T>): AsyncState<T> {
  const data = ref<T | null>(null) as Ref<T | null>
  const isLoading = ref(false)
  const error = ref<ApiError | null>(null)

  async function execute(...args: unknown[]): Promise<T | null> {
    isLoading.value = true
    error.value = null
    try {
      data.value = await fn(...args)
      return data.value
    } catch (e: unknown) {
      error.value = isApiError(e)
        ? e
        : { code: 'UNKNOWN', message: String(e) }
      return null
    } finally {
      isLoading.value = false
    }
  }

  function reset() {
    data.value = null
    error.value = null
    isLoading.value = false
  }

  return { data, isLoading, error, execute, reset }
}

function isApiError(e: unknown): e is ApiError {
  return typeof e === 'object' && e !== null && 'code' in e && 'message' in e
}

