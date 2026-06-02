import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // 💡 true 대신 0.0.0.0 으로 확실하게 지정
    allowedHosts: true,
    port: 5174 // 현재 열려있는 5174 포트 지정
  }
})