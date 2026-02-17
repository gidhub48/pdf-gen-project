import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/view/Home.vue')
    },
    {
      path: '/pdf',
      name: 'pdf',
      component: () => import('@/view/PdfMaker.vue')
    }
  ],
})

export default router
