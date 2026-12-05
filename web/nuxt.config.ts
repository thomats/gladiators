import tailwindcss from '@tailwindcss/vite'
import { NEWS_SLUGS_QUERY } from './app/queries/news'
import { TEAM_SLUGS_QUERY } from './app/queries/teams'

const SANITY_API_VERSION = '2026-11-30'

/**
 * Build-time Sanity queries (published content only), each fetched once per build and cached.
 * They decide whether /news and /teams exist at all and which pages get prerendered.
 * If NUXT_PUBLIC_SANITY_QUERY_ENDPOINT is set, it is used instead of the Sanity API,
 * exactly like the @nuxtjs/sanity module does for page queries (e.g. a local fixture server).
 */
const buildQueryCache = new Map<string, Promise<unknown>>()
function buildQuery<T>(query: string): Promise<T> {
  if (!buildQueryCache.has(query)) buildQueryCache.set(query, fetchBuildQuery(query))
  return buildQueryCache.get(query) as Promise<T>
}

async function fetchBuildQuery(query: string): Promise<unknown> {
  const projectId = process.env.NUXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NUXT_PUBLIC_SANITY_DATASET
  const forwardEndpoint = process.env.NUXT_PUBLIC_SANITY_QUERY_ENDPOINT
  if (!projectId || !dataset) {
    throw new Error('NUXT_PUBLIC_SANITY_PROJECT_ID and NUXT_PUBLIC_SANITY_DATASET must be set (see web/.env.example)')
  }

  let res: Response
  if (forwardEndpoint) {
    res = await fetch(forwardEndpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query, params: {} }),
    })
  }
  else {
    const url = new URL(`https://${projectId}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${dataset}`)
    url.searchParams.set('query', query)
    url.searchParams.set('perspective', 'published')
    res = await fetch(url)
  }
  // Fail the build rather than silently publishing a site without news or teams.
  if (!res.ok) throw new Error(`Sanity build query failed: ${res.status} ${await res.text()}`)
  const { result } = (await res.json()) as { result: unknown }
  return result
}

const publishedNewsSlugs = () => buildQuery<string[]>(NEWS_SLUGS_QUERY)
const publishedTeamSlugs = () => buildQuery<string[]>(TEAM_SLUGS_QUERY)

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
      meta: [{ name: 'theme-color', content: '#4C2A8A' }],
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
        // Hero headline is the largest element on the landing page: fetch the font early.
        preload: true,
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

  hooks: {
    // News and team pages appear automatically once there is published content (and the site is
    // rebuilt). Nothing published: their routes are ignored. This has to happen in `nitro:config`,
    // because Nuxt also hands every static page route to the crawler while rendering.
    async 'nitro:config'(nitroConfig) {
      if (nitroConfig.dev) return
      const ignore: RegExp[] = []
      if ((await publishedNewsSlugs()).length === 0) ignore.push(/^\/news(\/|$)/)
      if ((await publishedTeamSlugs()).length === 0) ignore.push(/^\/teams(\/|$)/)
      if (ignore.length === 0) return
      nitroConfig.prerender ||= {}
      nitroConfig.prerender.ignore = [...(nitroConfig.prerender.ignore ?? []), ...ignore]
    },
    // Prerender every article and team page explicitly (not only those the crawler happens to
    // find linked, e.g. posts behind "Weitere News laden").
    async 'prerender:routes'({ routes }) {
      const newsSlugs = await publishedNewsSlugs()
      if (newsSlugs.length > 0) {
        routes.add('/news')
        for (const slug of newsSlugs) routes.add(`/news/${encodeURIComponent(slug)}`)
      }
      const teamSlugs = await publishedTeamSlugs()
      if (teamSlugs.length > 0) {
        routes.add('/teams') // redirects to the first team
        for (const slug of teamSlugs) routes.add(`/teams/${encodeURIComponent(slug)}`)
      }
    },
  },

  runtimeConfig: {
    public: {
      // Local preview of teams with "Auf der Website zeigen" switched off: NUXT_PUBLIC_SHOW_HIDDEN_TEAMS=true.
      // Only honoured by `nuxt dev` (see useShowHiddenTeams); static builds ignore it.
      showHiddenTeams: false,
    },
  },

  sanity: {
    // Public values (Free plan dataset is public). No token: never ship one to the client.
    projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NUXT_PUBLIC_SANITY_DATASET,
    // Pinned on purpose; bump deliberately after checking the Sanity changelog.
    apiVersion: SANITY_API_VERSION,
    // Published content only, never drafts (also without relying on the absence of a token).
    perspective: 'published',
    // Static builds are triggered by a publish webhook; the CDN could still serve stale content.
    useCdn: false,
  },
})
