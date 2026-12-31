import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative paths let the built site work from any folder or host.
  base: './',
  plugins: [react()],
})
