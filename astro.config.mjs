import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://opticavisionmas.com',
  integrations: [
    sitemap(),
    react(),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },
});