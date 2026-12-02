import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    watch: {
      usePolling: true,
      interval: 300,
    },
    // En desarrollo todas las llamadas a /api van al API Gateway
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
