import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { hasRole, hasAnyPermission } from '@/utils/permission'
import { ElMessage } from 'element-plus'
import { logger } from '@/utils/logger'

import UniversalView from '@/views/Universal/index.vue'
import HomeIndex from '@/views/layout/index.vue'
import HomeView from '@/views/layout/HomeView.vue'
import Help from '@/views/layout/help.vue'
import AboutUs from '@/views/layout/aboutUs.vue'
import Service from '@/views/layout/service.vue'
import Privacy from '@/views/layout/privacy.vue'
import PositionView from '@/views/position/JobList/PositionView.vue'
import PositionDetail from '@/views/position/Detail/PositionDetail.vue'
import PositionHome from '@/views/position/index.vue'
import ComanyHome from '@/views/Company/index.vue'
import ComanyIndex from '@/views/Company/Home/index.vue'
import ComanyDynamic from '@/views/Company/Dynamic/index.vue'
import ComanyEvaluate from '@/views/Company/Evaluate/index.vue'
import ComanyRecruitment from '@/views/Company/Recruitment/index.vue'
// import SquareView from '@/views/Square/index.vue'
import SquareView from '@/views/Customer/index.vue'
import TalentView from '@/views/Talent/index.vue'
import TogetherView from '@/views/Together/index.vue'

// 用户端 管理界面
import MySystemIndex from '@/views/User_System/index.vue'
import MySystemDynamic from '@/views/User_System/Dynamic/index.vue'
import MySystemHunting from '@/views/User_System/Hunting/index.vue'
import MySystemCreation from '@/views/User_System/Creation/index.vue'
import MySystemCollection from '@/views/User_System/Collection/index.vue'
import MySystemFollow from '@/views/User_System/Follow/index.vue'

// 广场
import SquareHome from '@/views/Square/Home/index.vue'
import SquareSubSystem from '@/views/Square/SubSystem/index.vue'
import SquareMyFollow from '@/views/Square/MyFollow/index.vue'
import SquareHelp from '@/views/Square/Help/index.vue'
import SquareSettings from '@/views/Square/Settings/index.vue'
import SquareSubSystemWorks from '@/views/Square/SubSystem/Home/index.vue'
import SquareSubSystemComments from '@/views/Square/SubSystem/Comment/index.vue'
import SquareSubSystemLikes from '@/views/Square/SubSystem/Like/index.vue'


// 专属顾问
import CounselorHome from '@/views/Counselor/index.vue'
import CounselorView from '@/views/Counselor/components/index.vue'

// 隐私保护
import PrivacyHome from '@/views/User_System/Privacy/index.vue'
import PrivacyBlockCompany from '@/views/User_System/Privacy/BlockCompany/index.vue'
import PrivacyViewPermissions from '@/views/User_System/Privacy/ViewPermissions/index.vue'

// 消息通知
import NoticeHome from '@/views/User_System/Notice/index.vue'
import NoticeQuickReplies from '@/views/User_System/Notice/QuickReplies/index.vue'
import NoticeGreetings from '@/views/User_System/Notice/Greetings/index.vue'
import NoticeReminders from '@/views/User_System/Notice/Reminder/index.vue'

// 账号安全
import SafetyHome from '@/views/User_System/Safety/index.vue'
import SafetySystem from '@/views/User_System/Safety/System/index.vue'

// 个人设置
import SettingsHome from '@/views/User_System/Settings/index.vue'
import SettingsBasicInfo from '@/views/User_System/Settings/BasicInfo/index.vue'

// 企业端路由
import EnterprisePosition from '@/views/Enterprise_System/Position/index.vue'
import EnterpriseExpert from '@/views/Enterprise_System/Expert/index.vue'
import Counselor from '@/views/Enterprise_System/Counselor/index.vue'
import EnterpriseHelp from '@/views/Enterprise_System/Help/index.vue'
import EnterpriseDialogue from '@/views/Enterprise_System/Dialogue/index.vue'
import EnterpriseTogether from '@/views/Enterprise_System/Together/index.vue'
import EnterpriseSquare from '@/views/Enterprise_System/Square/index.vue'
import EnterpriseManagement from '@/views/Enterprise_System/Management/index.vue'
import EnterpriseHome from '@/views/Enterprise_System/Home/index.vue'
import EnterpriseHomeIndex from '@/views/Enterprise_System/Home/IndexHome/index.vue'
import EnterpriseHomeInfo from '@/views/Enterprise_System/Home/CompanyHome/index.vue'

// 企业端 首页
import EnterpriseHomeInfoIndex from '@/views/Enterprise_System/Home/CompanyHome/Home/index.vue'
import EnterpriseHomeInfoDynamic from '@/views/Enterprise_System/Home/CompanyHome/Dynamic/index.vue'
import EnterpriseHomeInfoEvaluate from '@/views/Enterprise_System/Home/CompanyHome/Evaluate/index.vue'
import EnterpriseHomeInfoIndexSettingHome from '@/views/Enterprise_System/Home/SettingsHome/index.vue'
import EnterpriseHomeInfoIndexSettingUser from '@/views/Enterprise_System/Home/SettingsHome/UserInfo/index.vue'
import EnterpriseHomeInfoIndexSettingBind from '@/views/Enterprise_System/Home/SettingsHome/Bind/index.vue'
import EnterpriseHomeInfoIndexSettingSayhi from '@/views/Enterprise_System/Home/SettingsHome/Seyhi/index.vue'
import EnterpriseHomeInfoIndexSettingReminder from '@/views/Enterprise_System/Home/SettingsHome/Reminder/index.vue'
import EnterpriseHomeInfoAddress from '@/views/Enterprise_System/Home/AddressHome/index.vue'
import EnterpriseHomeInfoInterviewRecord from '@/views/Enterprise_System/Home/InterviewRecord/index.vue'


// 企业端 经验广场
import EnterpriseSquareHome from '@/views/Enterprise_System/Square/Home/index.vue'
import EnterpriseSquareSub from '@/views/Enterprise_System/Square/Sub/index.vue'
import EnterpriseSquareSubHome from '@/views/Enterprise_System/Square/Sub/Home/index.vue'
import EnterpriseSquareSubComment from '@/views/Enterprise_System/Square/Sub/Comment/index.vue'
import EnterpriseSquareSubLike from '@/views/Enterprise_System/Square/Sub/Like/index.vue'
import EnterpriseSquareData from '@/views/Enterprise_System/Square/DataCenter/index.vue'
import EnterpriseSquareFavorites from '@/views/Enterprise_System/Square/Favorites/index.vue'
import EnterpriseSquareFollowing from '@/views/Enterprise_System/Square/Following/index.vue'
import EnterpriseSquareSupport from '@/views/Enterprise_System/Square/Support/index.vue'
import EnterpriseSquareSettings from '@/views/Enterprise_System/Square/MySettings/index.vue'

// 企业端 职位管理
import EnterprisePosition_list from '@/views/Enterprise_System/Position/List/index.vue'
import EnterprisePosition_create from '@/views/Enterprise_System/Position/Create/index.vue'
import EnterprisePosition_record from '@/views/Enterprise_System/Position/Record/index.vue'




// 个人简历路由
import UserHome from '@/views/User/index.vue'

// 共创界面
// import CooperationView from '@/views/Together/Cooperation/index.vue'
// import ExcellentView from '@/views/Together/Excellent/index.vue'
// import LearnMore from '@/views/Together/LearnMore/index.vue'
// import BusinessView from '@/views/Together/Business/index.vue'

// 企业 共创界面
import Enterprise_CooperationView from '@/views/Enterprise_System/Together/Cooperation/index.vue'
import Enterprise_BusinessView from '@/views/Enterprise_System/Together/Business/index.vue'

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
              component: HomeIndex,
              meta: { theme: 'white' },
              children: [
                {
                  path: '',
                  name: 'home',
                  meta: { theme: 'white', title: '首页' },
                  component: HomeView
                },
                {
                  path: 'help',
                  name: 'help',
                  meta: { theme: 'white', title: '使用帮助' },
                  component: Help
                },
                {
                  path: 'aboutUs',
                  name: 'aboutUs',
                  meta: { theme: 'white', title: '关于我们' },
                  component: AboutUs
                },
                {
                  path: 'service',
                  name: 'service',
                  meta: { theme: 'white', title: '服务协议' },
                  component: Service
                },
                {
                  path: 'privacy',
                  name: 'privacy',
                  meta: { theme: 'white', title: '服务协议' },
                  component: Privacy
                },
                // {
                //   path: 'more',
                //   name: 'learnMore',
                //   meta: { theme: 'while', title: '了解更多' },
                //   component: LearnMore
                // },
                {
                  path: 'my',
                  meta: { 
                    theme: 'white', 
                    title: '个人中心',
                    requiresCurrentRole: 'JOBSEEKER',
                    availableRoles: ['JOBSEEKER', 'RECRUITER']
                  },
                  component: MySystemIndex,
                  children: [
                    {
                      path: '',
                      redirect: { name: 'my_dynamic' }
                    },
                    {
                      path: 'dynamic',
                      name: 'my_dynamic',
                      meta: { 
                        theme: 'white', 
                        title: '动态',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: MySystemDynamic
                    },
                    {
                      path: 'hunting',
                      name: 'my_hunting',
                      meta: { 
                        theme: 'white', 
                        title: '我的求职',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER']
                      },
                      component: MySystemHunting
                    },
                    {
                      path: 'creation',
                      name: 'my_creation',
                      meta: { 
                        theme: 'white', 
                        title: '共创项目',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: MySystemCreation
                    },
                    {
                      path: 'collection',
                      name: 'my_collection',
                      meta: { 
                        theme: 'white', 
                        title: '我的收藏',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: MySystemCollection
                    },
                    {
                      path: 'follow',
                      name: 'my_follow',
                      meta: { 
                        theme: 'white', 
                        title: '我的关注',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: MySystemFollow
                    },
                    {
                      path: 'settings',
                      meta: { 
                        theme: 'white', 
                        title: '个人设置',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: SettingsHome,
                      children: [
                        {
                          path: '',
                          name: 'settings_home',
                          redirect: { name: 'settings_basic_info' }
                        },
                        {
                          path: 'basic-info',
                          name: 'settings_basic_info',
                          meta: { 
                            theme: 'white', 
                            title: '基础信息设置',
                            requiresCurrentRole: 'JOBSEEKER',
                            availableRoles: ['JOBSEEKER', 'RECRUITER'],
                            hideLayout: true // 标记：隐藏布局
                          },
                          component: SettingsBasicInfo
                        }
                      ]
                    },
                    {
                      path: 'basic-info-settings',
                      name: 'basic_info_settings',
                      meta: { 
                        theme: 'white', 
                        title: '基础信息设置',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER'],
                        hideLayout: true // 独立页面，不显示导航
                      },
                      component: SettingsBasicInfo
                    }
                  ]
                },
                {
                  path: 'privacy',
                  meta: { theme: 'white', title: '隐私保护' },
                  component: PrivacyHome,
                  children: [
                    {
                      path: '',
                      name: 'privacy_home',
                      redirect: { name: 'block_company' }
                    },
                    {
                      path: 'block',
                      name: 'block_company',
                      meta: { theme: 'white' },
                      component: PrivacyBlockCompany
                    },
                    {
                      path: 'view',
                      name: 'view_permissions',
                      meta: { theme: 'white' },
                      component: PrivacyViewPermissions
                    }
                  ]
                },
                {
                  path: 'notice',
                  meta: { theme: 'white', title: '消息通知' },
                  component: NoticeHome,
                  children: [
                    {
                      path: '',
                      name: 'notice_home',
                      redirect: { name: 'notice_quick-replies' }
                    },
                    {
                      path: 'quick-replies',
                      name: 'notice_quick-replies',
                      meta: { theme: 'white' },
                      component: NoticeQuickReplies
                    },
                    {
                      path: 'greetings',
                      name: 'notice_greetings',
                      meta: { theme: 'white' },
                      component: NoticeGreetings
                    },
                    {
                      path: 'reminders',
                      name: 'notice_reminders',
                      meta: { theme: 'white' },
                      component: NoticeReminders
                    }
                  ]
                },
                {
                  path: 'safety',
                  meta: { theme: 'white' },
                  component: SafetyHome,
                  children: [
                    {
                      path: '',
                      name: 'safety_home',
                      redirect: { name: 'safety_home_system' }
                    },
                    {
                      path: 'system',
                      name: 'safety_home_system',
                      meta: { theme: 'white' },
                      component: SafetySystem
                    }
                  ]
                }
              ]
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
              meta: { theme: 'white', title: '我的信息' }
            },
            {
              path: 'talent',
              name: 'talent',
              component: TalentView,
              meta: { theme: 'black' }
            },
            // {
            //   path: 'together',
            //   name: 'together',
            //   component: TogetherView,
            //   meta: { 
            //     theme: 'black',
            //     requiresCurrentRole: 'JOBSEEKER',
            //     availableRoles: ['JOBSEEKER', 'RECRUITER']
            //   },
            //   children: [
            //     {
            //       path: '',
            //       name: 'general-together-cooperation',
            //       meta: { 
            //         theme: 'black', 
            //         title: '项目合作',
            //         requiresCurrentRole: 'JOBSEEKER',
            //         availableRoles: ['JOBSEEKER', 'RECRUITER']
            //       },
            //       component: CooperationView
            //     },
            //     // {
            //     //   path: 'excellent',
            //     //   name: 'together-excellent',
            //     //   meta: { theme: 'black', title: '优秀企业' },
            //     //   component: ExcellentView
            //     // },
            //     {
            //       path: 'business',
            //       name: 'general-together-business',
            //       meta: { 
            //         theme: 'black', 
            //         title: '创业项目',
            //         requiresCurrentRole: 'JOBSEEKER',
            //         availableRoles: ['JOBSEEKER', 'RECRUITER']
            //       },
            //       component: BusinessView
            //     }
            //   ]
            // },
            {
              path: 'counselor',
              name: 'enterprise_counselor',
              component: CounselorHome,
              meta: { 
                theme: 'black',
                // requiresCurrentRole: 'JOBSEEKER',
                // availableRoles: ['JOBSEEKER', 'RECRUITER']
              },
              children: [
                {
                  path: '',
                  name: 'counselorView',
                  meta: { theme: 'black' },
                  component: CounselorView
                }
              ]
              
            },
            {
              path: 'square',
              name: 'square',
              component: SquareView,
              meta: { 
                theme: 'black',
                // requiresCurrentRole: 'JOBSEEKER',
                // availableRoles: ['JOBSEEKER', 'RECRUITER']
              },
              children: [
                {
                  path: '',
                  name: 'square-home',
                  meta: { theme: 'black' },
                  component: SquareHome
                },
                {
                  path: 'sub',
                  name: 'square-sub',
                  meta: { 
                    theme: 'black',
                    requiresCurrentRole: 'JOBSEEKER',
                    availableRoles: ['JOBSEEKER', 'RECRUITER']
                  },
                  component: SquareSubSystem,
                  children: [
                    {
                      path: 'works',
                      name: 'square-sub-works',
                      meta: { 
                        theme: 'black',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: SquareSubSystemWorks
                    },
                     {
                      path: 'comments',
                      name: 'square-sub-comments',
                      meta: { 
                        theme: 'black',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: SquareSubSystemComments
                    },
                     {
                      path: 'likes',
                      name: 'square-sub-likes',
                      meta: { 
                        theme: 'black',
                        requiresCurrentRole: 'JOBSEEKER',
                        availableRoles: ['JOBSEEKER', 'RECRUITER']
                      },
                      component: SquareSubSystemLikes
                    }
                  ]
                },
                {
                  path: 'follow',
                  name: 'square-myfollow',
                  meta: { 
                    theme: 'black',
                    requiresCurrentRole: 'JOBSEEKER',
                    availableRoles: ['JOBSEEKER', 'RECRUITER']
                  },
                  component: SquareMyFollow
                },
                {
                  path: 'help',
                  name: 'square-help',
                  meta: { 
                    theme: 'black',
                    requiresCurrentRole: 'JOBSEEKER',
                    availableRoles: ['JOBSEEKER', 'RECRUITER']
                  },
                  component: SquareHelp
                },
                {
                  path: 'settings',
                  name: 'square-settings',
                  meta: { 
                    theme: 'black',
                    requiresCurrentRole: 'JOBSEEKER',
                    availableRoles: ['JOBSEEKER', 'RECRUITER']
                  },
                  component: SquareSettings
                }
              ]

            }
          ]
        }
      ],
    },
    {
      path: '/compsystem',
      component: () => import('../views/Enterprise_System/index.vue'),
      meta: { 
        theme: 'black', 
        title: '企业管理端', 
        visit: 'enterprise',
        requiresCurrentRole: 'RECRUITER',
        availableRoles: ['RECRUITER', 'JOBSEEKER']
      },
      children: [
        {
          path: '',
          redirect: '/compsystem/home',
          meta: { 
            theme: 'black', 
            title: '首页',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER']
          }
        },
        {
          path: 'home',
          name: 'enterprise_home',
          meta: { 
            theme: 'black', 
            title: '管理首页',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER']
          },
          component: EnterpriseHome,
          children: [
            {
              path: '',
              name: 'enterprise_home_index',
              meta: { theme: 'black', title: '首页' },
              component: EnterpriseHomeIndex
            },
            {
              path: 'setting',
              name: 'enterprise_home_setting',
              meta: { theme: 'black', title: '账号设置' },
              component: EnterpriseHomeInfoIndexSettingHome,
              children: [
                {
                  path: '',
                  name: 'enterprise_home_setting_index',
                  meta: { theme: 'black', title: '账号设置' },
                  component: EnterpriseHomeInfoIndexSettingUser
                },
                {
                  path: 'bind',
                  name: 'enterprise_home_setting_bind',
                  meta: { theme: 'black', title: '账号设置' },
                  component: EnterpriseHomeInfoIndexSettingBind
                },
                {
                  path: 'sayhi',
                  name: 'enterprise_home_setting_sayhi',
                  meta: { theme: 'black', title: '账号设置' },
                  component: EnterpriseHomeInfoIndexSettingSayhi
                },
                {
                  path: 'reminder',
                  name: 'enterprise_home_setting_reminder',
                  meta: { theme: 'black', title: '账号设置' },
                  component: EnterpriseHomeInfoIndexSettingReminder
                }
              ]
            },
            {
              path: 'interview',
              name: 'enterprise_home_interview',
              meta: { theme: 'black', title: '面试' },
              component: EnterpriseHomeInfoInterviewRecord
            },
            {
              path: 'info/:id',
              name: 'enterprise_home_info',
              meta: { theme: 'black', title: '公司主页' },
              component: EnterpriseHomeInfo,
              children: [
                {
                  path: '',
                  name: 'enterprise_home_info_index',
                  meta: { theme: 'black', title: '公司主页' },
                  component: EnterpriseHomeInfoIndex
                },
                {
                  path: 'dynamic',
                  name: 'enterprise_home_info_dynamic',
                  meta: { theme: 'black', title: '公司主页' },
                  component: EnterpriseHomeInfoDynamic
                },
                {
                  path: 'evaluate',
                  name: 'enterprise_home_info_evaluate',
                  meta: { theme: 'black', title: '公司主页' },
                  component: EnterpriseHomeInfoEvaluate
                }
              ]
            },
            {
              path: 'address',
              name: 'enterprise_home_address',
              meta: { theme: 'black', title: '地址管理' },
              component: EnterpriseHomeInfoAddress
            }
          ]
        },
        {
          path: 'position',
          name: 'enterprise_position',
          meta: { 
            theme: 'black', 
            title: '职位管理',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER']
          },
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
          path: 'counselor',
          name: 'counselor',
          component: Counselor,
          meta: { theme: 'black', title: '专属顾问' }
        },
        {
          path: 'help',
          name: 'Enterprise_help',
          component: EnterpriseHelp,
          meta: { theme: 'black', title: '使用帮助' }
        },
        {
          path: 'expert',
          name: 'enterprise_expert',
          meta: { theme: 'black', title: '搜索人才' },
          component: EnterpriseExpert
        },
        {
          path: 'dialogue',
          name: 'enterprise_dialogue',
          meta: { 
            theme: 'black', 
            title: '正在沟通',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER', 'JOBSEEKER']
          },
          component: EnterpriseDialogue
        },
        {
          path: 'together',
          name: 'enterprise_together',
          meta: { 
            theme: 'black', 
            title: '共创合作',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER', 'JOBSEEKER']
          },
          component: EnterpriseTogether,
          children: [
            {
              path: '',
              name: 'together_cooperation',
              meta: { theme: 'black', title: '项目合作' },
              component: Enterprise_CooperationView
            },
            {
              path: 'business',
              name: 'together_business',
              meta: { theme: 'black', title: '创业项目' },
              component: Enterprise_BusinessView
            }
          ]
        },
        {
          path: 'square',
          name: 'enterprise_square',
          meta: { 
            theme: 'black', 
            title: '经验广场',
            requiresCurrentRole: 'RECRUITER',
            availableRoles: ['RECRUITER', 'JOBSEEKER']
          },
          component: EnterpriseSquare,
          children: [
            {
              path: '',
              name: 'enterprise_square_home',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareHome
            },
            {
              path: 'sub',
              name: 'enterprise_square_sub',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareSub,
              children: [
                {
                  path: '',
                  name: 'enterprise_square_sub_home',
                  meta: { theme: 'black', title: '经验广场' },
                  component: EnterpriseSquareSubHome
                },
                {
                  path: 'comment',
                  name: 'enterprise_square_sub_comment',
                  meta: { theme: 'black', title: '经验广场' },
                  component: EnterpriseSquareSubComment
                }, {
                  path: 'like',
                  name: 'enterprise_square_sub_like',
                  meta: { theme: 'black', title: '经验广场' },
                  component: EnterpriseSquareSubLike
                }
              ]
            },
            {
              path: 'data',
              name: 'enterprise_square_data',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareData
            },
            {
              path: 'favorites',
              name: 'enterprise_square_favorites',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareFavorites
            },
            {
              path: 'following',
              name: 'enterprise_square_following',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareFollowing
            },
            {
              path: 'support',
              name: 'enterprise_square_support',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareSupport
            },
            {
              path: 'settings',
              name: 'enterprise_square_settings',
              meta: { theme: 'black', title: '经验广场' },
              component: EnterpriseSquareSettings
            }
          ]
        },
        {
          path: 'management',
          name: 'enterprise_management',
          meta: { theme: 'black', title: '公司管理' },
          component: EnterpriseManagement
        }
      ]
    },
    {
      path: '/admin/login',
      name: 'admin_login',
      component: () => import('../views/Admin_System/Login/index.vue'),
      meta: {
        theme: 'black',
        title: '管理员登录',
        requiresAuth: false  // 登录页面不需要认证
      }
    },
    {
      path: '/support/login',
      name: 'support_login',
      component: () => import('../views/CustomerService/Login/index.vue'),
      meta: {
        theme: 'black',
        title: '客服登录',
        requiresAuth: false  // 登录页面不需要认证
      }
    },
    {
      path: '/enterprise/login',
      name: 'enterprise_login',
      component: () => import('../views/Enterprise_System/Login/index.vue'),
      meta: {
        theme: 'black',
        title: '企业端登录',
        requiresAuth: false  // 登录页面不需要认证
      }
    },
    {
      path: '/support/workbench',
      name: 'support_workbench',
      component: () => import('../views/Admin_System/CustomerService/Workbench/index.vue'),
      meta: {
        theme: 'black',
        title: '客服工作台',
        requiresAuth: true,
        requiresRole: 'SUPPORT'  // 允许 SUPPORT 或 ADMIN 角色（在路由守卫中处理）
      }
    },
    {
      path: '/admin',
      component: () => import('../views/Admin_System/index.vue'),
      meta: { 
        theme: 'black', 
        title: '管理后台',
        requiresAuth: true,
        requiresRole: 'ADMIN'
      },
      children: [
        {
          path: '',
          redirect: '/admin/dashboard',
          meta: { theme: 'black', title: '数据看板' }
        },
        {
          path: 'dashboard',
          name: 'admin_dashboard',
          component: () => import('../views/Admin_System/Dashboard/index.vue'),
          meta: { 
            theme: 'black',
            title: '数据看板',
            permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_DASHBOARD']
          }
        },
        {
          path: 'users',
          name: 'admin_users',
          component: () => import('../views/Admin_System/Users/index.vue'),
          meta: { theme: 'black', title: '业务用户查看' },
          children: [
            {
              path: '',
              name: 'admin_users_home',
              redirect: '/admin/users/jobseekers'
            },
            {
              path: 'jobseekers',
              name: 'admin_users_jobseekers',
              component: () => import('../views/Admin_System/Users/Jobseekers/index.vue'),
              meta: { 
                theme: 'black',
                title: '求职者管理',
                permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_LIST']
              }
            },
            {
              path: 'jobseekers/:id',
              name: 'admin_users_jobseekers_detail',
              component: () => import('../views/Admin_System/Users/Jobseekers/Detail.vue'),
              meta: { 
                theme: 'black',
                title: '求职者详情',
                permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_DETAIL']
              }
            },
            {
              path: 'recruiters',
              name: 'admin_users_recruiters',
              component: () => import('../views/Admin_System/Users/Recruiters/index.vue'),
              meta: { 
                theme: 'black',
                title: '招聘者管理',
                permissions: ['ADMIN_MANAGEMENT_RECRUITER_LIST']
              }
            }
          ]
        },
        {
          path: 'users/companies',
          name: 'admin_users_companies',
          component: () => import('../views/Admin_System/Users/Companies/index.vue'),
          meta: { 
            theme: 'black',
            title: '公司管理',
            permissions: ['ADMIN_MANAGEMENT_COMPANY_LIST']
          }
        },
        {
          path: 'users/all',
          name: 'admin_users_all',
          component: () => import('../views/Admin_System/Users/AllUsers/index.vue'),
          meta: { 
            theme: 'black',
            title: '用户管理',
            permissions: ['ADMIN_ACCOUNT_USER_LIST']
          }
        },
        {
          path: 'roles',
          name: 'admin_roles',
          component: () => import('../views/Admin_System/Roles/index.vue'),
          meta: { 
            theme: 'black',
            title: '角色权限管理',
            permissions: ['ADMIN_ROLE_CREATE']
          }
        },
        {
          path: 'complaints',
          name: 'admin_complaints',
          component: () => import('../views/Admin_System/Complaints/index.vue'),
          meta: { 
            theme: 'black',
            title: '投诉管理',
            permissions: ['ADMIN_MANAGEMENT_COMPLAINT_LIST']
          }
        },
        {
          path: 'feedback',
          name: 'admin_feedback',
          component: () => import('../views/Admin_System/Feedback/index.vue'),
          meta: { 
            theme: 'black',
            title: '意见反馈',
            permissions: ['ADMIN_MANAGEMENT_FEEDBACK_LIST']
          }
        },
        {
          path: 'customer-service',
          name: 'admin_customer_service',
          component: () => import('../views/Admin_System/CustomerService/index.vue'),
          meta: { 
            theme: 'black',
            title: '客服管理',
            permissions: ['ADMIN_MANAGEMENT_CUSTOMER_SERVICE_LIST']
          },
          children: [
            {
              path: '',
              name:'admin_customer_service_staff_home',
              redirect: '/admin/customer-service/staff'
            },
            {
              path: 'staff',
              name: 'admin_customer_service_staff',
              component: () => import('../views/Admin_System/CustomerService/Staff/index.vue'),
              meta: { 
                theme: 'black',
                title: '客服人员管理',
                permissions: ['ADMIN_MANAGEMENT_CUSTOMER_SERVICE_STAFF']
              }
            },
            {
              path: 'sessions',
              name: 'admin_customer_service_sessions',
              component: () => import('../views/Admin_System/CustomerService/Sessions/index.vue'),
              meta: { 
                theme: 'black',
                title: '客服会话管理',
                permissions: ['ADMIN_MANAGEMENT_CUSTOMER_SERVICE_SESSIONS']
              }
            },
            {
              path: 'workbench',
              name: 'admin_customer_service_workbench',
              component: () => import('../views/Admin_System/CustomerService/Workbench/index.vue'),
              meta: { 
                theme: 'black',
                title: '客服工作台',
                permissions: ['ADMIN_MANAGEMENT_CUSTOMER_SERVICE_WORKBENCH']
              }
            }
          ]
        },
        {
          path: 'consultant',
          name: 'admin_consultant',
          component: () => import('../views/Admin_System/Consultant/index.vue'),
          meta: { 
            theme: 'black',
            title: '顾问服务',
            permissions: ['CONSULTANT_APPLICATION_VIEW']
          },
          children: [
            {
              path: '',
              name: 'admin_consultant_applications_home',
              redirect: '/admin/consultant/applications'
            },
            {
              path: 'applications',
              name: 'admin_consultant_applications',
              component: () => import('../views/Admin_System/Consultant/Applications/index.vue'),
              meta: { 
                theme: 'black',
                title: '求职申请管理',
                permissions: ['CONSULTANT_APPLICATION_VIEW']
              }
            },
            {
              path: 'applications/:id',
              name: 'admin_consultant_application_detail',
              component: () => import('../views/Admin_System/Consultant/Applications/index.vue'),
              meta: { 
                theme: 'black',
                title: '申请详情',
                permissions: ['CONSULTANT_APPLICATION_DETAIL']
              }
            },
            {
              path: 'talent-intentions',
              name: 'admin_consultant_talent_intentions',
              component: () => import('../views/Admin_System/Consultant/TalentInterests/index.vue'),
              meta: { 
                theme: 'black',
                title: '人才意向记录',
                permissions: ['CONSULTANT_TALENT_INTENTION_VIEW']
              }
            },
            {
              path: 'statistics',
              name: 'admin_consultant_statistics',
              component: () => import('../views/Admin_System/Consultant/Statistics/index.vue'),
              meta: { 
                theme: 'black',
                title: '顾问服务统计',
                permissions: ['CONSULTANT_STATISTICS_VIEW']
              }
            }
          ]
        },
        {
          path: 'dict',
          name: 'admin_dict',
          component: () => import('../views/Admin_System/Dict/index.vue'),
          meta: { 
            theme: 'black',
            title: '字典管理'
          }
        },
        {
          path: 'system',
          name: 'admin_system',
          component: () => import('../views/Admin_System/System/index.vue'),
          meta: {
            theme: 'black',
            title: '系统设置'
          }
        },
        {
          path: 'config',
          name: 'admin_config',
          component: () => import('../views/Admin_System/Config/index.vue'),
          meta: {
            theme: 'black',
            title: '配置管理',
            permissions: ['ADMIN_CONFIG_VIEW', 'ADMIN_CONFIG_CREATE', 'ADMIN_CONFIG_UPDATE', 'ADMIN_CONFIG_DELETE']
          }
        },
        {
          path: 'deploy',
          name: 'admin_deploy',
          component: () => import('../views/Admin_System/Deploy/index.vue'),
          meta: {
            theme: 'black',
            title: '部署记录管理',
            permissions: ['ADMIN_DEPLOY_VIEW']
          }
        },
        {
          path: 'wechat-mapping',
          name: 'admin_wechat_mapping',
          component: () => import('../views/Admin_System/WechatMapping/index.vue'),
          meta: {
            theme: 'black',
            title: '企微映射管理',
            permissions: ['ADMIN_WECHAT_MAPPING_VIEW', 'ADMIN_WECHAT_MAPPING_CREATE', 'ADMIN_WECHAT_MAPPING_UPDATE', 'ADMIN_WECHAT_MAPPING_DELETE']
          }
        },
        {
          path: 'sql',
          name: 'admin_sql',
          component: () => import('../views/Admin_System/Sql/index.vue'),
          meta: {
            theme: 'black',
            title: 'SQL执行',
            permissions: ['ADMIN_SQL_EXECUTE', 'ADMIN_SQL_VIEW']
          }
        },
        {
          path: 'login-logs',
          name: 'admin_login_logs',
          component: () => import('../views/Admin_System/LoginLog/index.vue'),
          meta: { 
            theme: 'black',
            title: '登录日志',
            requiresAuth: true,
            requiresRole: 'ADMIN',
            permissions: ['ADMIN_LOGIN_LOG_LIST']
          }
        },
        {
          path: 'external-api-logs',
          name: 'admin_external_api_logs',
          component: () => import('../views/Admin_System/ExternalApiLog/index.vue'),
          meta: { 
            theme: 'black',
            title: '外部接口调用记录',
            requiresAuth: true,
            requiresRole: 'ADMIN',
            permissions: ['ADMIN_SYSTEM_EXTERNAL_API_LOG_LIST']
          }
        },
        {
          path: 'bailian',
          name: 'admin_bailian',
          component: () => import('../views/Admin_System/Bailian/index.vue'),
          meta: { 
            theme: 'black',
            title: '百炼模型测试',
            requiresAuth: true,
            requiresRole: 'ADMIN',
            permissions: ['ADMIN_SYSTEM_BAILIAN_TEST']
          }
        },
        {
          path: 'conversations',
          name: 'admin_conversations',
          component: () => import('../views/Admin_System/Conversation/index.vue'),
          meta: { 
            theme: 'black',
            title: '会话管理',
            requiresAuth: true,
            requiresRole: 'ADMIN',
            permissions: ['ADMIN_COMMUNICATION_CONVERSATION_LIST']
          }
        },
        {
          path: 'chat-messages',
          name: 'admin_chat_messages',
          component: () => import('../views/Admin_System/ChatMessage/index.vue'),
          meta: { 
            theme: 'black',
            title: '聊天消息管理',
            requiresAuth: true,
            requiresRole: 'ADMIN',
            permissions: ['ADMIN_COMMUNICATION_MESSAGE_LIST']
          }
        },
        {
          path: 'create-admin',
          name: 'admin_create_admin',
          component: () => import('../views/Admin_System/CreateAdmin/index.vue'),
          meta: { 
            theme: 'black',
            title: '创建管理员'
          }
        },
        // 内容管理
        {
          path: 'content/articles',
          name: 'admin_content_articles',
          component: () => import('../views/Admin_System/Content/Articles/index.vue'),
          meta: { 
            theme: 'black',
            title: '文章管理'
          }
        },
        {
          path: 'content/categories',
          name: 'admin_content_categories',
          component: () => import('../views/Admin_System/Content/Categories/index.vue'),
          meta: { 
            theme: 'black',
            title: '分类管理'
          }
        },
        {
          path: 'content/positions',
          name: 'admin_content_positions',
          component: () => import('../views/Admin_System/Content/Positions/index.vue'),
          meta: { 
            theme: 'black',
            title: '职位管理'
          }
        },
        {
          path: 'content/resumes',
          name: 'admin_content_resumes',
          component: () => import('../views/Admin_System/Content/Resumes/index.vue'),
          meta: { 
            theme: 'black',
            title: '简历管理'
          }
        },
        {
          path: 'content/collaboration',
          name: 'admin_content_collaboration',
          component: () => import('../views/Admin_System/Content/Collaboration/index.vue'),
          meta: { 
            theme: 'black',
            title: '共创管理'
          }
        },
        // 系统通知
        {
          path: 'notifications/list',
          name: 'admin_notifications_list',
          component: () => import('../views/Admin_System/Notifications/List/index.vue'),
          meta: { 
            theme: 'black',
            title: '通知列表'
          }
        },
        {
          path: 'notifications/send',
          name: 'admin_notifications_send',
          component: () => import('../views/Admin_System/Notifications/Send/index.vue'),
          meta: { 
            theme: 'black',
            title: '发送通知'
          }
        },
        // CMS管理
        {
          path: 'cms/homepage',
          name: 'admin_cms_homepage',
          component: () => import('../views/Admin_System/CMS/Homepage/index.vue'),
          meta: { 
            theme: 'black',
            title: '首页管理'
          }
        },
        {
          path: 'cms/pages',
          name: 'admin_cms_pages',
          component: () => import('../views/Admin_System/CMS/Pages/index.vue'),
          meta: { 
            theme: 'black',
            title: '页面管理'
          }
        },
        {
          path: 'cms/templates',
          name: 'admin_cms_templates',
          component: () => import('../views/Admin_System/CMS/Templates/index.vue'),
          meta: { 
            theme: 'black',
            title: '模板管理'
          }
        },
        // OBS管理
        {
          path: 'obs',
          name: 'admin_obs',
          component: () => import('../views/Admin_System/OBS/index.vue'),
          meta: { 
            theme: 'black',
            title: 'OBS管理',
            permissions: ['ADMIN_OBS_CONFIG_VIEW']
          }
        },
        // 文件管理（OBS管理子菜单）
        {
          path: 'obs/files',
          name: 'admin_obs_files',
          component: () => import('../views/Admin_System/OBS/FileManagement.vue'),
          meta: { 
            theme: 'black',
            title: '文件管理',
            permissions: ['ADMIN_OBS_FILE_LIST']
          }
        },
        {
          path: 'cms/banners',
          name: 'admin_cms_banners',
          component: () => import('../views/Admin_System/CMS/Banners/index.vue'),
          meta: { 
            theme: 'black',
            title: '轮播图管理'
          }
        },
        // 权限管理
        {
          path: 'permissions/list',
          name: 'admin_permissions_list',
          component: () => import('../views/Admin_System/Permissions/List/index.vue'),
          meta: { 
            theme: 'black',
            title: '权限列表'
          }
        },
        {
          path: 'permissions/assign',
          name: 'admin_permissions_assign',
          component: () => import('../views/Admin_System/Permissions/Assign/index.vue'),
          meta: { 
            theme: 'black',
            title: '权限分配'
          }
        },
        {
          path: 'permissions/statistics',
          name: 'admin_permissions_statistics',
          component: () => import('../views/Admin_System/Permissions/Statistics/index.vue'),
          meta: { 
            theme: 'black',
            title: '权限统计',
            requiresAuth: true,
            requiresRole: 'ADMIN'
          }
        },
        {
          path: 'permissions/audit',
          name: 'admin_permissions_audit',
          component: () => import('../views/Admin_System/Permissions/Audit/index.vue'),
          meta: { 
            theme: 'black',
            title: '审计日志',
            requiresAuth: true,
            requiresRole: 'ADMIN'
          }
        },
        {
          path: 'path-role-mapping',
          name: 'admin_path_role_mapping',
          component: () => import('../views/Admin_System/PathRoleMapping/index.vue'),
          meta: { 
            theme: 'black',
            title: '路径角色映射',
            requiresAuth: true,
            requiresRole: 'ADMIN'
          }
        }
      ]
    }
  ]
})

// 路由全局守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (from.meta?.requireSave) {
    localStorage.removeItem('timer')
  }
  // 开发环境：输出调试信息（减少重复日志，只在路径变化时输出）
  if (import.meta.env.DEV && (to.path.startsWith('/admin') || to.path.startsWith('/support')) && from.path !== to.path) {
    logger.debug('路由守卫', '路由守卫检查', {
      path: to.path,
      from: from.path,
      requiresAuth: to.meta.requiresAuth,
      requiresRole: to.meta.requiresRole,
      userInfo: !!userStore.userInfo,
      roles: userStore.roles
    })
  }
  
  // 已登录的管理员访问登录页，跳转到管理后台
  if (to.path === '/admin/login' && userStore.userInfo && hasRole('ADMIN')) {
    if (import.meta.env.DEV) {
      logger.info('路由守卫', '已登录管理员访问登录页，跳转到管理后台')
    }
    next('/admin/dashboard')
    return
  }
  
  // 已登录的客服或管理员访问登录页，跳转到客服工作台
  if (to.path === '/support/login' && userStore.userInfo && (hasRole('SUPPORT') || hasRole('ADMIN'))) {
    if (import.meta.env.DEV) {
      logger.info('路由守卫', '已登录客服/管理员访问登录页，跳转到客服工作台')
    }
    next('/support/workbench')
    return
  }
  
  // 已登录的企业用户访问企业端登录页，跳转到企业端首页
  if (to.path === '/enterprise/login' && userStore.userInfo && hasRole('RECRUITER')) {
    if (import.meta.env.DEV) {
      logger.info('路由守卫', '已登录企业用户访问登录页，跳转到企业端首页')
    }
    next('/compsystem/home')
    return
  }
  
  // 访问客服工作台但未登录，跳转到登录页
  if (to.path === '/support/workbench' && !userStore.userInfo) {
    if (import.meta.env.DEV) {
      logger.warn('路由守卫', '用户未登录，跳转到客服登录页')
    }
    ElMessage.warning('请先登录')
    next('/support/login')
    return
  }
  
  // 访问客服工作台但角色不符，跳转到登录页（防止死循环）
  if (to.path === '/support/workbench' && userStore.userInfo) {
    if (to.meta.requiresRole) {
      // 允许 SUPPORT 或 ADMIN 角色访问
      const hasSupportRole = hasRole('SUPPORT')
      const hasAdminRole = hasRole('ADMIN')
      const hasRequiredRole = hasSupportRole || hasAdminRole
      
      if (!hasRequiredRole) {
        // 防止死循环：如果从登录页跳转过来，阻止导航
        if (from.path === '/support/login') {
          if (import.meta.env.DEV) {
            logger.warn('路由守卫', '检测到死循环，阻止导航', {
              from: from.path,
              to: to.path,
              roles: userStore.roles
            })
          }
          next(false) // 阻止导航，避免死循环
          return
        }
        
        if (import.meta.env.DEV) {
          logger.error('路由守卫', '角色权限不足', {
            required: to.meta.requiresRole,
            current: userStore.roles,
            rolesArray: Array.isArray(userStore.roles) ? [...userStore.roles] : [],
            hasSupport: hasSupportRole,
            hasAdmin: hasAdminRole
          })
        }
        ElMessage.error('您没有客服权限，请确保账号已分配SUPPORT或ADMIN角色')
        next('/support/login')
        return
      }
    }
  }
  
  // 访问管理后台但未登录，跳转到登录页
  if (to.path.startsWith('/admin') && to.path !== '/admin/login') {
    if (!userStore.userInfo) {
      if (import.meta.env.DEV) {
        logger.warn('路由守卫', '用户未登录，跳转到登录页')
      }
      ElMessage.warning('请先登录')
      next('/admin/login')
      return
    }
    
    // 检查管理员角色
    if (to.meta.requiresRole && !hasRole(to.meta.requiresRole)) {
      if (import.meta.env.DEV) {
        logger.error('路由守卫', '角色权限不足', {
          required: to.meta.requiresRole,
          current: userStore.roles
        })
      }
      ElMessage.error('您没有管理员权限')
      next('/admin/login')
      return
    }
  }
  
  // 访问企业端但未登录，跳转到企业端登录页
  if (to.path.startsWith('/compsystem') && to.path !== '/enterprise/login') {
    // 检查用户是否已登录（优先检查 token，因为 token 是登录的必要条件）
    const hasToken = userStore.getToken()
    const hasUserInfo = userStore.userInfo && (
      Object.keys(userStore.userInfo).length > 0 || 
      userStore.userInfo.id || 
      userStore.userInfo.username ||
      userStore.userInfo.phone
    )
    
    // 如果有 token，说明用户已登录，允许访问（即使 userInfo 可能还未完全加载）
    // 如果没有 token 且没有 userInfo，说明用户未登录
    if (!hasToken && !hasUserInfo) {
      console.log('用户未登录，跳转到企业端登录页', {
        hasToken: !!hasToken,
        hasUserInfo: !!hasUserInfo,
        userInfo: userStore.userInfo,
        roles: userStore.roles,
        currentRole: userStore.currentRole
      })
      if (import.meta.env.DEV) {
        logger.warn('路由守卫', '用户未登录，跳转到企业端登录页', {
          hasToken: !!hasToken,
          hasUserInfo: !!hasUserInfo,
          userInfo: userStore.userInfo,
          roles: userStore.roles,
          currentRole: userStore.currentRole
        })
      }
      ElMessage.warning('请先登录')
      next('/enterprise/login')
      return
    }
    
    // 如果有 token 但没有 userInfo，可能是用户信息还未加载完成
    // 允许访问，但会在后续的角色检查中处理
    if (hasToken && !hasUserInfo && import.meta.env.DEV) {
      logger.warn('路由守卫', '用户已登录但 userInfo 未加载完成', {
        hasToken: !!hasToken,
        userInfo: userStore.userInfo
      })
    }
    
    // 检查企业端角色（如果需要）
    if (to.meta.requiresCurrentRole && !userStore.hasCurrentRole('RECRUITER')) {
      if (import.meta.env.DEV) {
        logger.warn('路由守卫', '当前角色不匹配，需要RECRUITER角色', {
          currentRole: userStore.currentRole,
          roles: userStore.roles,
          path: to.path
        })
      }
      
      // 检查是否是认证相关页面（企业认证、设置等）
      // 这些页面允许没有RECRUITER角色的用户访问，以便完成企业认证
      const authRelatedPaths = ['/compsystem/home', '/compsystem/home/setting', '/compsystem/home/info']
      const isAuthRelatedPath = authRelatedPaths.some(path => to.path.startsWith(path))
      
      if (isAuthRelatedPath) {
        // 允许访问认证相关页面，但提示用户需要完成认证
        if (to.path !== '/compsystem/home') {
          ElMessage.warning('请先完成企业四要素认证以使用完整功能')
        }
        next() // 允许访问
        return
      }
      
      // 检查是否有RECRUITER角色可以切换
      if (userStore.roles && userStore.roles.includes('RECRUITER')) {
        ElMessage.warning('请切换到企业端角色')
        // 不跳转到登录页，而是提示切换角色
        // 用户可以在企业端首页切换角色
        next('/compsystem/home')
        return
      } else {
        // 其他页面需要RECRUITER角色，拒绝访问
        sessionStorage.setItem('RECRUITER', true)
       // ElMessage.error('您没有企业端权限，请先完成企业四要素认证')
        next('/compsystem/home') // 跳转到企业端首页（可以访问认证页面）
        return
      }
    }
  }
  
  // 检查是否需要登录（其他路由）
  if (to.meta.requiresAuth && !to.path.startsWith('/admin') && !userStore.userInfo) {
    if (import.meta.env.DEV) {
      logger.warn('路由守卫', '用户未登录')
    }
    ElMessage.warning('请先登录')
    next('/home')
    return
  }
  
  // 检查当前角色是否匹配（用于多角色数据隔离）
  if (to.meta.requiresCurrentRole && !to.path.startsWith('/admin') && !to.path.startsWith('/support')) {
    const requiredRole = to.meta.requiresCurrentRole
    const currentRoleValue = userStore.currentRole
    
    if (import.meta.env.DEV) {
      logger.debug('路由守卫', '当前角色检查', {
        requiredCurrentRole: requiredRole,
        currentRole: currentRoleValue,
        userRoles: userStore.roles
      })
    }
    
    // 如果当前角色不匹配，检查是否在可用角色列表中
    if (!userStore.hasCurrentRole(requiredRole)) {
      const availableRoles = to.meta.availableRoles || []
      const hasAvailableRole = availableRoles.length > 0 && userStore.roles.some(r => availableRoles.includes(r))
      
      if (hasAvailableRole) {
        // 用户有可用角色，提示切换角色
        if (import.meta.env.DEV) {
          logger.warn('路由守卫', '当前角色不匹配，需要切换角色', {
            requiredRole,
            currentRole: currentRoleValue,
            availableRoles
          })
        }
        
        ElMessage.warning({
          message: `该页面需要${requiredRole}角色，当前为${currentRoleValue || '未设置'}，是否切换？`,
          duration: 3000,
          showClose: true
        })
        
        // 可以在这里添加角色切换的确认对话框
        // 暂时跳转到首页，让用户手动切换角色
        next('/home')
        return
      } else {
        // 用户没有可用角色，拒绝访问
        if (import.meta.env.DEV) {
          logger.error('路由守卫', '当前角色不匹配且无可用角色', {
            requiredRole,
            currentRole: currentRoleValue,
            availableRoles
          })
        }
        ElMessage.error('您没有权限访问该页面')
        next('/home')
        return
      }
    }
  }
  
  // 检查角色权限（其他路由）
  if (to.meta.requiresRole && !to.path.startsWith('/admin')) {
    const hasRequiredRole = hasRole(to.meta.requiresRole)
    if (import.meta.env.DEV) {
      logger.debug('路由守卫', '角色检查', {
        requiredRole: to.meta.requiresRole,
        userRoles: userStore.roles,
        hasRole: hasRequiredRole
      })
    }
    if (!hasRequiredRole) {
      if (import.meta.env.DEV) {
        logger.error('路由守卫', '角色权限不足', {
          required: to.meta.requiresRole,
          current: userStore.roles
        })
      }
      ElMessage.error('您没有权限访问该页面')
      next('/home')
      return
    }
  }
  
  // 检查细粒度权限
  if (to.meta.permissions && to.meta.permissions.length > 0) {
    const hasRequiredPermission = hasAnyPermission(to.meta.permissions)
    if (import.meta.env.DEV) {
      logger.debug('路由守卫', '权限检查', {
        requiredPermissions: to.meta.permissions,
        userPermissions: userStore.permissions,
        hasPermission: hasRequiredPermission
      })
    }
    if (!hasRequiredPermission) {
      // 如果是管理员角色，允许访问（即使没有具体权限）
      if (userStore.hasRole && userStore.hasRole('ADMIN')) {
        if (import.meta.env.DEV) {
          logger.warn('路由守卫', '权限不足，但用户是管理员，允许访问')
        }
        next()
        return
      }
      if (import.meta.env.DEV) {
        logger.error('路由守卫', '权限不足', {
          required: to.meta.permissions,
          current: userStore.permissions
        })
      }
      ElMessage.error('您没有权限访问该功能')
      next('/home')
      return
    }
  }
  
  // 企业端访问检查（保留原有逻辑）
  if (to.meta.visit) {
    if (!userStore.userInfo) {
      return next(false)
    }
  }
  
  if (import.meta.env.DEV && to.path.startsWith('/admin')) {
    logger.debug('路由守卫', '通过检查，允许访问')
  }
  
  next()
})

export default router
