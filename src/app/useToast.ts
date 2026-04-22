/**
 * useToast.ts — Composable singleton pour afficher des notifications toast.
 *
 * Utilisation dans une vue :
 *   const toast = useToast()
 *   toast.show('Message', 'success')
 */
import { ref } from 'vue'

type ToastType = 'success' | 'error' | 'warning' | 'info'

const message = ref('')
const type = ref<ToastType>('info')
const visible = ref(false)

let hideTimeout: ReturnType<typeof setTimeout> | null = null

export function useToast() {
  function show(msg: string, toastType: ToastType = 'info', duration = 3000) {
    if (hideTimeout) clearTimeout(hideTimeout)
    message.value = msg
    type.value = toastType
    visible.value = true
    hideTimeout = setTimeout(() => { visible.value = false }, duration)
  }

  function hide() {
    visible.value = false
  }

  return { message, type, visible, show, hide }
}

