// vite.config.ts  (рекомендуется .ts для автодополнения)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'   // ← ОБЯЗАТЕЛЬНО этот импорт!

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),   // ← теперь работает
  ],
})