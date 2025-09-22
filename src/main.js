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
app.use(createPinia().use(persist))
app.use(router)

app.mount('#app')
