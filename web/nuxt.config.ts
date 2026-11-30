import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/sanity', '@nuxt/fonts'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  app: {
    head: {
      htmlAttrs: { lang: 'de-CH' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logo/gladiators-shield.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [{ name: 'theme-color', content: '#532C6D' }],
    },
  },

  // Fonts are downloaded at build time and served from our own domain (no Google CDN at runtime).
  fonts: {
    families: [
      {
        name: 'Saira',
        provider: 'google',
        weights: ['400 900'],
        styles: ['normal'],
        subsets: ['latin', 'latin-ext'],
        variableAxis: { wdth: [['50', '125']] },
      },
      {
        name: 'Barlow',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal', 'italic'],
        subsets: ['latin', 'latin-ext'],
      },
    ],
  },

  nitro: {
    prerender: {
      // Phase 1: the Sanity-backed /news pages stay unpublished until there are real articles.
      // Remove this once news ships (design-handoff.md §1).
      ignore: ['/news'],
    },
  },

  sanity: {
    // Public values (Free plan dataset is public). No token: never ship one to the client.
    projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NUXT_PUBLIC_SANITY_DATASET,
    // Pinned on purpose; bump deliberately after checking the Sanity changelog.
    apiVersion: '2026-11-30',
    // Static builds are triggered by a publish webhook; the CDN could still serve stale content.
    useCdn: false,
  },
})
