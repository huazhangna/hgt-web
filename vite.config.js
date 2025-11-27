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
        target: 'http://39.104.58.220:8080',
        // target: 'http://127.0.0.1:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log('Sending Request to the Target:', req.method, req.url);
            // 移除可能导致问题的请求头
            proxyReq.removeHeader('origin');
            proxyReq.removeHeader('referer');
            // 确保Content-Type正确
            if (req.method === 'POST' || req.method === 'PUT') {
              proxyReq.setHeader('Content-Type', 'application/json');
            }
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
          });
        }
      },
      '/ws': {
        // target: 'http://39.104.58.220:8080',
        target: 'http://39.104.58.220:8080',
        // target: 'http://127.0.0.1:8080',
        changeOrigin: true,
        ws: true,
        secure: false,
        rewrite: (path) => path,
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('WebSocket proxy error:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            // 移除 origin 头，避免后端 CORS 检查失败
            proxyReq.removeHeader('origin');
            proxyReq.setHeader('Origin', 'http://39.104.58.220:8080');
            console.log('WebSocket HTTP request:', req.url);
          });
          proxy.on('proxyReqWs', (proxyReq, req) => {
            proxyReq.removeHeader('origin');
            proxyReq.setHeader('Origin', 'http://39.104.58.220:8080');
            console.log('WebSocket upgrade request:', req.url);
          });
        }
      }
    }
  }
})
