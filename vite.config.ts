import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Добавляем эту строку
  base: '/StickerFacePreland/', 
  
  plugins: [react()],
})