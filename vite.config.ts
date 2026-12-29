import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so the app works seamlessly on both
// GitHub Pages (/<repo>/) and root domains (Vercel, Netlify, custom domain).
export default defineConfig({
  base: './',
  plugins: [react()],
});
