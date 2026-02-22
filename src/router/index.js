import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import ShowDetailView from '@/views/ShowDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
  },
  {
    path: '/shows/:id',
    name: 'show-detail',
    component: ShowDetailView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
