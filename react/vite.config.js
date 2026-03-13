import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        markets: resolve(__dirname, 'markets.html'),
        wallet: resolve(__dirname, 'wallet.html'),
        settings: resolve(__dirname, 'settings.html'),
        login: resolve(__dirname, 'login.html'),
        templatemo: resolve(__dirname, 'templatemo.html'),
      },
    },
  },
})
