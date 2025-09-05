import './assets/main.scss'
import 'element-plus/dist/index.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import { dragScroll } from './directives/dragScroll'
import draggable from './directives/draggable'

const app = createApp(App)
app.directive('drag-scroll', dragScroll)
app.directive('drag-draggable', draggable)
app.use(createPinia().use(persist))
app.use(router)

app.mount('#app')
