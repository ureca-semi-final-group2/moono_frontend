import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // /api 로 시작하는 요청을 백엔드로 프록시
      '/api': {
        // target: 'http://localhost:8080', // 일단 로컬로 설정
        target: 'http://13.209.225.10:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
