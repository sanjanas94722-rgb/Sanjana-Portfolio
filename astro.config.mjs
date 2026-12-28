// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sanjana-portfolio.sanjanas94722.workers.dev', // Replace after first deploy
  vite: {
    plugins: [tailwindcss()],
  },
});