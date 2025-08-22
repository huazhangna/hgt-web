import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/layout/HomeView.vue'
import PositionView from '@/views/position/JobList/PositionView.vue'
import PositionDetail from '@/views/position/Detail/PositionDetail.vue'
import PositionHome from '@/views/position/index.vue'
import ComanyHome from '@/views/Company/index.vue'
import ComanyIndex from '@/views/Company/Home/index.vue'
import ComanyDynamic from '@/views/Company/Dynamic/index.vue'
import ComanyEvaluate from '@/views/Company/Evaluate/index.vue'
import ComanyRecruitment from '@/views/Company/Recruitment/index.vue'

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
    },
    {
      path: '/comany/:id',
      component: ComanyHome,
      meta: { theme: 'black', title: '公司信息' },
      children: [
        {
          path: '',
          name: 'comany',
          component: ComanyIndex,
          meta: { theme: 'black', title: '公司主页' },
        },
        {
          path: 'recruitment',
          name: 'recruitment',
          component: ComanyRecruitment,
          meta: { theme: 'black', title: '招聘职位' },
        },
        {
          path: 'dynamic',
          name: 'dynamic',
          component: ComanyDynamic,
          meta: { theme: 'black', title: '最新动态' },
        },
        {
          path: 'evaluate',
          name: 'evaluate',
          component: ComanyEvaluate,
          meta: { theme: 'black', title: '公司点评' },
        },
      ]
    }
  ],
})

export default router
