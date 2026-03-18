import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/orders': 'http://localhost:5001',
      '/dashboard-data': 'http://localhost:5001',
      '/dashboard-config': 'http://localhost:5001',
    }
  }
})
