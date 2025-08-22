import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/layout/HomeView.vue'
import PositionView from '@/views/position/JobList/PositionView.vue'
import PositionDetail from '@/views/position/Detail/PositionDetail.vue'
import PositionHome from '@/views/position/index.vue'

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
      component: PositionHome,
      meta: { theme: 'black', title: '职位列表' },
      children: [
        {
          path: '',
          name: 'position',
          component: PositionView,
          meta: { theme: 'black', title: '职位列表' },
        },
        {
          path: 'detail/:id',
          name: 'queryDetail',
          component: PositionDetail,
          meta: { theme: 'black', title: '职位详情' },
        }
      ]
    }
  ],
})

export default router
