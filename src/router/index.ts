import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/create-user',
      name: 'create-user',
      component: () => import('@/views/CreateUserView.vue'),
    },
    {
      path: '/qr-display',
      name: 'qr-display',
      component: () => import('@/views/QrDisplayView.vue'),
    },
    {
      path: '/authenticate',
      name: 'authenticate',
      component: () => import('@/views/AuthenticateView.vue'),
    },
    {
      path: '/expired',
      name: 'expired',
      component: () => import('@/views/ExpiredCredentialsView.vue'),
    },
    {
      // 404 — doit rester en dernier
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router

