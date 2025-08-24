import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ajuste o target do proxy para o host/porta do seu backend local
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Fastify local
        changeOrigin: true,
      },
    },
  },
})
