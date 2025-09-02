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

// 企业端路由
import EnterpriseHome from '@/views/Enterprise_System/Home/index.vue'
import EnterprisePosition from '@/views/Enterprise_System/Position/index.vue'
import EnterpriseExpert from '@/views/Enterprise_System/Expert/index.vue'
import EnterpriseDialogue from '@/views/Enterprise_System/Dialogue/index.vue'
import EnterpriseTogether from '@/views/Enterprise_System/Together/index.vue'
import EnterpriseSquare from '@/views/Enterprise_System/Square/index.vue'
import EnterpriseManagement from '@/views/Enterprise_System/Management/index.vue'

// 企业端子路由
import EnterprisePosition_list from '@/views/Enterprise_System/Position/List/index.vue'
import EnterprisePosition_create from '@/views/Enterprise_System/Position/Create/index.vue'
import EnterprisePosition_record from '@/views/Enterprise_System/Position/Record/index.vue'

// 个人简历路由
import UserHome from '@/views/User/index.vue'
import UserInfo from '@/views/User/Info/index.vue'
import UserAdvantage from '@/views/User/Advantage/index.vue'
import UserWant from '@/views/User/Want/index.vue'
import UserProject from '@/views/User/Project/index.vue'
import UserJob from '@/views/User/Job/index.vue'
import UserEducation from '@/views/User/Education/index.vue'
import UserCertificate from '@/views/User/Certificate/index.vue'
import UserAdd from '@/views/User/Add/index.vue'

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
              path: 'user',
              name: 'user',
              component: UserHome,
              meta: { theme: 'black', title: '我的信息' },
              children: [
                {
                  path: '',
                  name: 'userinfo',
                  meta: { theme: 'black', title: '个人信息' },
                  component: UserInfo
                },
                {
                  path: 'advantage',
                  name: 'userAdvantage',
                  meta: { theme: 'black', title: '个人优势' },
                  component: UserAdvantage
                },
                {
                  path: 'want',
                  name: 'userWant',
                  meta: { theme: 'black', title: '期望职位' },
                  component: UserWant
                },
                {
                  path: 'job',
                  name: 'userJob',
                  meta: { theme: 'black', title: '工作经历' },
                  component: UserJob
                },
                {
                  path: 'project',
                  name: 'userProject',
                  meta: { theme: 'black', title: '项目经历' },
                  component: UserProject
                },
                {
                  path: 'education',
                  name: 'userEducation',
                  meta: { theme: 'black', title: '教育经历' },
                  component: UserAdvantage
                },
                {
                  path: 'certificate',
                  name: 'userCertificate',
                  meta: { theme: 'black', title: '资格证书' },
                  component: UserCertificate
                },
                {
                  path: 'add',
                  name: 'userAdd',
                  meta: { theme: 'black', title: '自定义添加' },
                  component: UserAdd
                }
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
      meta: { theme: 'black', title: '企业管理端', visit: 'enterprise' },
      children: [
        {
          path: '',
          name: 'enterprise_home',
          meta: { theme: 'black', title: '管理首页' },
          component: EnterpriseHome
        },
        {
          path: 'position',
          name: 'enterprise_position',
          meta: { theme: 'black', title: '职位管理' },
          component: EnterprisePosition,
          children: [
            {
              path: '',
              name: 'enterprise_list',
              meta: { theme: 'black', title: '我的职位' },
              component: EnterprisePosition_list
            },
            {
              path: 'create',
              name: 'enterprise_create',
              meta: { theme: 'black', title: '发布职位' },
              component: EnterprisePosition_create
            },
            {
              path: 'record/:id',
              name: 'enterprise_record',
              meta: { theme: 'black', title: '职位记录' },
              component: EnterprisePosition_record
            }
          ]
        },
        {
          path: 'expert',
          name: 'enterprise_expert',
          meta: { theme: 'black', title: '搜索牛人' },
          component: EnterpriseExpert
        },
        {
          path: 'dialogue',
          name: 'enterprise_dialogue',
          meta: { theme: 'black', title: '正在沟通' },
          component: EnterpriseDialogue
        },
        {
          path: 'together',
          name: 'enterprise_together',
          meta: { theme: 'black', title: '共创合作' },
          component: EnterpriseTogether
        },
        {
          path: 'square',
          name: 'enterprise_square',
          meta: { theme: 'black', title: '经验广场' },
          component: EnterpriseSquare
        },
        {
          path: 'management',
          name: 'enterprise_management',
          meta: { theme: 'black', title: '公司管理' },
          component: EnterpriseManagement
        }
      ]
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
