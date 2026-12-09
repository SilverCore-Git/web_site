import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    // the hashed bundles get their own folder, cached for a year (nginx.conf); public/assets keeps
    // plain names (the kit, the images) and so a short cache
    assetsDir: '_app',
  },
});
