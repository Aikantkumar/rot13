// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://rot-13.com',
  integrations: [react()],
  i18n: {
    locales: ['en', 'es', 'ja', 'zh', 'fr', 'de', 'pt', 'ko', 'it'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    '/ciphers': '/information/ciphers',
    '/polybius-square': '/information/polybius-square',
    '/encoding': '/information/encoding',
    '/cryptography': '/information/cryptography',
    '/about': '/information/about',
    '/pipes/[slug]': '/tools/[slug]',
  },
});
