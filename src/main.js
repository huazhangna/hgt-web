import './assets/main.scss'
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import { dragScroll } from './directives/dragScroll'
import draggable from './directives/draggable'
import { clickOutside } from './directives/useClickOutside'
import { logger } from './utils/logger'

const app = createApp(App)
// 溢出部分支持鼠标按住拖出
app.directive('drag-scroll', dragScroll)
app.directive('drag-draggable', draggable)
// 当点击非该区域时触发 - 用于模态框或者弹出层的关闭
app.directive('click-outside', clickOutside)

const pinia = createPinia().use(persist)
app.use(pinia)
app.use(router)

// 全局配置 Element Plus，设置 ElMessage 的 z-index
app.use(ElementPlus, {
  // 配置 ElMessage 的默认属性
  message: {
    zIndex: 9999, // 设置为足够大的数值（如 9999/10000）
  },
})


// 开发环境：将 Pinia store 暴露到全局，方便调试
if (import.meta.env.DEV) {
  import('./stores/user').then(({ useUserStore }) => {
    // 获取 store 实例并暴露到全局
    const userStore = useUserStore()
    window.__USER_STORE__ = userStore
    window.__LOGGER__ = logger // 暴露日志工具到全局
    
    logger.info('调试', '💡 调试提示：在控制台可以使用 window.__USER_STORE__ 访问用户Store')
    logger.info('调试', '   例如：window.__USER_STORE__.userInfo')
    logger.info('调试', '   例如：window.__USER_STORE__.roles')
    logger.info('调试', '   例如：window.__USER_STORE__.permissions')
    logger.info('调试', '   例如：window.__USER_STORE__.isAdmin')
    logger.info('调试', '   例如：window.__USER_STORE__.hasRole("ADMIN")')
    logger.info('调试', '📊 当前用户信息：', {
      userInfo: userStore.userInfo,
      roles: userStore.roles,
      permissions: userStore.permissions,
      isAdmin: userStore.isAdmin
    })
  })
}

app.mount('#app')
