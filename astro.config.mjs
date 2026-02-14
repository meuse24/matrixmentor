import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://meuse24.info',
  base: '/apps/matrixmentor',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
