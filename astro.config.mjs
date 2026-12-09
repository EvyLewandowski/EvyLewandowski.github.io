// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { FEATURES } from './src/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://evylewandowski.github.io',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    // Plan du site pour les moteurs de recherche, avec les correspondances FR / EN
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        (FEATURES.butSkills || /\/(portfolio-apprentissage|learning-portfolio)\/$/.test(page) === false),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
    }),
  ],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Coloration du code : un thème clair et un thème sombre, choisis selon data-theme
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  devToolbar: { enabled: false },
});
