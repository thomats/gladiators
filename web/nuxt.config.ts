// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/sanity'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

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
