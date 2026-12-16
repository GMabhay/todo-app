import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import {fileURLtoPath, URL} from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias:{
      '@': fileURLtoPath(new URL('./src', import.meta.url)),
    }
  }
})
