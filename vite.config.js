import { fileURLToPath, URL } from 'node:url'
import postcssPxToViewport from 'postcss-px-to-viewport'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'


export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver({
        importStyle: 'sass'
      })],
    })
  ],
  define: {
    global: 'globalThis',
  },
  base: '/',
  build: {
    // 大幅降低内联阈值 (从 4MB 降到 4KB)
    assetsInlineLimit: 4096, // 4KB
    cssCodeSplit: true, // 启用 CSS 代码分割
    rollupOptions: {
      output: {
        // 优化资源输出路径
        assetFileNames: (assetInfo) => {
          if (/\.(woff2|ttf|otf?)$/.test(assetInfo.name)) {
            return 'assets/fonts/[name]-[hash][extname]'
          }
          if (/\.(png|jpe?g|gif|svg|webp)$/.test(assetInfo.name)) {
            return 'assets/images/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
        // 统一 chunk 文件命名规则，确保动态导入的模块文件名一致
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        // 启用代码分割
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            return 'vendor'
          }
        }
      }
    }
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
          @use "@/assets/fonts/fonts" as *;
          @use "@/styles/element/index.scss" as *;
        `
      }
    },
    postcss: {
      plugins: [
        postcssPxToViewport({
          viewportWidth: 1920,
          unitToConvert: 'px',
          viewportUnit: 'vw',
          fontViewportUnit: 'vw',
          selectorBlackList: ['.ignore-'],
          minPixelValue: 1,
          mediaQuery: false
        })
      ]
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    cors: true,
    proxy: {
      '/api': {
        // 支持环境变量配置，默认使用本地开发服务器
        // 可通过 VITE_API_TARGET 环境变量切换：http://39.104.58.220:8080
       //target: process.env.VITE_API_TARGET || 'http://127.0.0.1:8080',
           target: process.env.VITE_API_TARGET || 'http://39.104.58.220:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        // 对于文件上传，需要禁用 body 解析，让原始请求体直接传递
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            const isDev = process.env.NODE_ENV === 'development';
            if (isDev) {
              console.error('API proxy error:', err);
            }
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            const isDev = process.env.NODE_ENV === 'development';
            
            // 既然后端已允许所有跨域，不需要手动修改 origin/referer
            // changeOrigin: true 会自动处理跨域相关头部
            
            // 对于 multipart/form-data 请求，保留原始 Content-Type（包含 boundary）
            const contentType = req.headers['content-type'] || req.headers['Content-Type'] || '';
            if (contentType.includes('multipart/form-data')) {
              // 保留原始的 Content-Type，不修改
              if (isDev) {
                console.log('📤 Multipart:', req.method, req.url);
              }
            } else if ((req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') && !contentType) {
              // 对于非 multipart 的 POST/PUT/PATCH 请求，如果没有 Content-Type，设置为 JSON
              proxyReq.setHeader('Content-Type', 'application/json');
            }
            
            if (isDev) {
              console.log('→', req.method, req.url);
            }
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            const isDev = process.env.NODE_ENV === 'development';
            if (isDev) {
              console.log('←', proxyRes.statusCode, req.url);
            }
          });
        }
      },
      '/ws': {
        // WebSocket 代理配置
        target: process.env.VITE_API_TARGET || 'http://127.0.0.1:8080',
        // target: process.env.VITE_API_TARGET || 'http://39.104.58.220:8080',

        changeOrigin: true,
        ws: true,
        secure: false,
        rewrite: (path) => path,
        configure: (proxy, _options) => {
          const isDev = process.env.NODE_ENV === 'development';
          
          proxy.on('error', (err, _req, _res) => {
            if (isDev) {
              console.error('WebSocket proxy error:', err);
            }
          });
          
          // 既然后端已允许所有跨域，不需要手动修改 origin
          // changeOrigin: true 会自动处理跨域相关头部
          if (isDev) {
            proxy.on('proxyReqWs', (proxyReq, req) => {
              console.log('🔌 WebSocket upgrade:', req.url);
            });
          }
        }
      }
    }
  }
})
