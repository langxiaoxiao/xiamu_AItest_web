import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
console.log('vite config loaded')
// https://vite.dev/config/
export default defineConfig({

  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // 👇 就加在这里
  server: {
    host:true,
    proxy: {
      '/api': {
        target: 'http://192.168.3.136:8080', // 👈 你的后端地址
        changeOrigin: true,
        rewrite: (path) => path
      }
    }
  }
})
