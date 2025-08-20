import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/layout/HomeView.vue'
import PositionView from '../views/position/PositionView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: { name: 'home' }
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { theme: 'white' }
    },
    {
      path: '/position',
      name: 'position',
      component: PositionView,
      meta: { theme: 'black' }
    }
  ],
})

export default router
