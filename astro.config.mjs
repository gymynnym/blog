// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://blog.akuk.in',
  output: 'static',
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      langAlias: { Dockerfile: 'dockerfile' },
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  i18n: {
    locales: ['ko', 'en', 'ja'],
    defaultLocale: 'ko',
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
