import CounterSetupView from '@/counter/views/CounterSetupView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'CounterSetup',
      component: CounterSetupView
    }
  ],
})

export default router
