// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://YOUR-SUBDOMAIN.pages.dev', // Replace after first deploy
  vite: {
    plugins: [tailwindcss()],
  },
});