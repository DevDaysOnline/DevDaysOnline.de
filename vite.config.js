import fs from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import contentPlugin from './build/content-plugin.js'

export default defineConfig({
  plugins: [vue(), tailwindcss(), contentPlugin()],
  publicDir: 'static',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  ssgOptions: {
    onFinished() {
      fs.copyFileSync('dist/404/index.html', 'dist/404.html')
    }
  }
})
