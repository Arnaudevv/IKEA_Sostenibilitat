import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { titleKey: 'nav.home' }
  },
  {
    path: '/canvi-climatic',
    name: 'canvi-climatic',
    component: () => import('@/views/CanviClimaticView.vue'),
    meta: { titleKey: 'nav.climate' }
  },
  {
    path: '/petjada-carboni',
    name: 'petjada-carboni',
    component: () => import('@/views/PetjadaCarboniView.vue'),
    meta: { titleKey: 'nav.carbon' }
  },
  {
    path: '/asg',
    name: 'asg',
    component: () => import('@/views/ASGView.vue'),
    meta: { titleKey: 'nav.esg' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = `IKEA Sostenibilitat — ${to.meta.titleKey || ''}`
})

export default router