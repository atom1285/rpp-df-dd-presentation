import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'

export default defineConfig({
  base: '/rpp-df-dd-presentation/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  server: {
    port: 3000,
    open: true
  },
  plugins: [
    {
      name: 'copy-markdown',
      closeBundle() {
        try {
          mkdirSync('dist', { recursive: true })
          copyFileSync('presentation.md', 'dist/presentation.md')
        } catch (err) {
          console.warn('Failed to copy presentation.md:', err)
        }
      }
    }
  ]
})

