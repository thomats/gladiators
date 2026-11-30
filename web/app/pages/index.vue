<script setup lang="ts">
import { site } from '~~/content/site'
import { NEWS_LATEST_QUERY } from '~/queries/news'
import type { NEWS_LATEST_QUERY_RESULT } from '~/types/sanity.types'

const { data: latestNews } = await useSanityQuery<NEWS_LATEST_QUERY_RESULT>(NEWS_LATEST_QUERY, undefined, {
  key: 'news-latest',
})
const news = computed(() => latestNews.value ?? [])

const ogImage = `${site.url}/og-image.png`

useSeoMeta({
  title: site.meta.title,
  description: site.meta.description,
  ogTitle: site.meta.title,
  ogDescription: site.meta.description,
  ogType: 'website',
  ogUrl: site.url,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: site.name,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: `${site.url}/` }] })
</script>

<template>
  <main id="main">
    <SiteHeroSection />
    <!-- News: renders only when at least one post is published in Sanity -->
    <SiteNewsSection :posts="news" />
    <!-- "Ganze Tabelle" hidden until /tabelle exists (no fullTableHref) -->
    <SiteStandingsPanel
      :class="{ 'pt-16 md:pt-28': !news.length }"
      :title="site.standings.title"
      :season="site.standings.season"
      :rows="site.standings.rows"
    />
    <SiteTicketsSection />
    <SitePartnerStrip />
  </main>
</template>
