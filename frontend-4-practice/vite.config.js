import { defineConfig } from 'vite';
import bookingApi from './server/server.js';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  plugins: [bookingApi()],
  server: { port: 3000 },
});
