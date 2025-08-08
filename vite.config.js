import { fileURLToPath, URL } from 'node:url'
import postcssPxToViewport from 'postcss-px-to-viewport'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'
import { viteSingleFile } from "vite-plugin-singlefile"
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    viteSingleFile()
    // vueDevTools()
  ],
  base: './', // 确保使用相对路径
  build: {
    assetsInlineLimit: 4096 * 1024, // 内联所有资源（4MB以下）
    cssCodeSplit: false // 禁用CSS代码分割
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/assets/responsive" as *;
        `
      }
    },
    postcss: {
      plugins: [
        postcssPxToViewport({
          viewportWidth: 1920, // 设计稿宽度
          unitToConvert: 'px', // 要转换的单位
          viewportUnit: 'vw', // 转换后的单位
          fontViewportUnit: 'vw', // 字体使用的单位
          selectorBlackList: ['.ignore-'], // 忽略的类名
          minPixelValue: 1, // 最小转换值
          mediaQuery: false // 媒体查询内的px是否转换
        })
      ]
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    cors: true
  }
})
