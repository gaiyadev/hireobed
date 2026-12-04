import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Fixed at build time, so prerendered HTML and the hydrating client always agree on the year.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) =>
          /node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id) ? 'motion' : /node_modules\/(react|react-dom|scheduler)\//.test(id) ? 'vendor' : undefined,
      },
    },
  },
})
