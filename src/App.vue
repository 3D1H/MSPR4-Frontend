<template>
  <!-- Notification toast globale, disponible dans toute l'app -->
  <ToastNotification />
  <!-- Vue Router injecte la vue active ici -->
  <RouterView />
</template>

<script setup lang="ts">
import ToastNotification from '@/components/ToastNotification.vue'
</script>

