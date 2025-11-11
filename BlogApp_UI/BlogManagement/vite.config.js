import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API requests to backend to avoid CORS issues
      '/api': {
        target: 'https://localhost:7272',
        changeOrigin: true,
        secure: false, // Allow self-signed certificates
        rewrite: (path) => path, // Keep /api prefix
      },
    },
  },
})
