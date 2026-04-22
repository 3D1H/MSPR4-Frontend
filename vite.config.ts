import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Permet d'utiliser @/ comme raccourci vers src/ dans tous les imports
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
