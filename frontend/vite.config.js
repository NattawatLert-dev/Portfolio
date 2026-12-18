import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // chunk ของ Three.js (Orb) ใหญ่โดยธรรมชาติ แต่ถูก lazy-load จึงไม่กระทบ first paint
    chunkSizeWarningLimit: 1000,
  },
  server: {
    proxy: {
      // Dev: เรียก /api จาก browser แล้ว Vite ส่งต่อให้ backend (ไม่ติด CORS)
      '/api': {
        target: process.env.VITE_PROXY_TARGET || 'http://localhost:8080',
        changeOrigin: true,
      },
    },
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === 'true' },
  },
})
