import './assets/main.scss'
import 'element-plus/dist/index.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import { dragScroll } from './directives/dragScroll'
import draggable from './directives/draggable'
import { clickOutside } from './directives/useClickOutside'

const app = createApp(App)
// 溢出部分支持鼠标按住拖出
app.directive('drag-scroll', dragScroll)
app.directive('drag-draggable', draggable)
// 当点击非该区域时触发 - 用于模态框或者弹出层的关闭
app.directive('click-outside', clickOutside)

const pinia = createPinia().use(persist)
app.use(pinia)
app.use(router)

// 开发环境：将 Pinia store 暴露到全局，方便调试
if (import.meta.env.DEV) {
  import('./stores/user').then(({ useUserStore }) => {
    window.__USER_STORE__ = useUserStore
    console.log('💡 调试提示：在控制台可以使用 window.__USER_STORE__ 访问用户Store')
    console.log('   例如：window.__USER_STORE__.userInfo')
    console.log('   例如：window.__USER_STORE__.roles')
    console.log('   例如：window.__USER_STORE__.isAdmin')
  })
}

app.mount('#app')
