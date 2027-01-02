
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/maisha-portfolio/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
