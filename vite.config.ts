import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const NGROK_BASE = 'https://jett-granulative-jimmy.ngrok-free.dev';

const traProxy = {
  target: NGROK_BASE,
  changeOrigin: true,
  secure: true,
  headers: {
    'ngrok-skip-browser-warning': 'true',
  },
};

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    proxy: {
      '/webhook': traProxy,
      '/webhook-test': traProxy,
    },
  },
  preview: {
    host: true,
    proxy: {
      '/webhook': traProxy,
      '/webhook-test': traProxy,
    },
  },
});
