import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' — сайт работает и на GitHub Pages (в подпапке), и локально.
export default defineConfig({
  base: './',
  plugins: [react()],
});
