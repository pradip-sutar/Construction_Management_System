// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    port: 4174,
    host: true,
    allowedHosts: ['construction.vichaarlab.in']
  }
})
