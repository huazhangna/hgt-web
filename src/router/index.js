import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

import UniversalView from '@/views/Universal/index.vue'
import HomeView from '@/views/layout/HomeView.vue'
import PositionView from '@/views/Position/JobList/PositionView.vue'
import PositionDetail from '@/views/Position/Detail/PositionDetail.vue'
import PositionHome from '@/views/Position/index.vue'
import ComanyHome from '@/views/Company/index.vue'
import ComanyIndex from '@/views/Company/Home/index.vue'
import ComanyDynamic from '@/views/Company/Dynamic/index.vue'
import ComanyEvaluate from '@/views/Company/Evaluate/index.vue'
import ComanyRecruitment from '@/views/Company/Recruitment/index.vue'
import SquareView from '@/views/Square/index.vue'
import TalentView from '@/views/Talent/index.vue'
import TogetherView from '@/views/Together/index.vue'

import EnterpriseView from '@/views/Enterprise_System/index.vue'
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      children: [
        {
          path: '',
          component: UniversalView,
          children: [
            {
              path: '',
              redirect: { name: 'home' }
            },
            {
              path: '/home',
              name: 'home',
              component: HomeView,
              meta: { theme: 'white' }
            },
            {
              path: 'position',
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
              path: 'comany/:id',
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
            },
            {
              path: 'talent',
              name: 'talent',
              component: TalentView,
              meta: { theme: 'black' }
            },
            {
              path: 'together',
              name: 'together',
              component: TogetherView,
              meta: { theme: 'black' }
            },
            {
              path: 'square',
              name: 'square',
              component: SquareView,
              meta: { theme: 'black' }
            }
          ]
        }
      ],
    },
    {
      path: '/compsystem',
      component: () => import('../views/Enterprise_System/index.vue'),
      meta: { theme: 'black', title: '企业管理端', visit: 'enterprise' }
    }
  ]
})

// 路由全局守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.visit) {
    if (!userStore.userInfo) {
      return next(false)
    }
    next()
  } else {
    next()
  }
})

export default router
