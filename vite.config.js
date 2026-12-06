import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 404.html is its own page, served by the Worker for unknown paths.
  build: { rollupOptions: { input: ['index.html', '404.html'] } },
})
