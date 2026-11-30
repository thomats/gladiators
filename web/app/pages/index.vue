<script setup lang="ts">
import { site } from '~~/content/site'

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
    <!-- News: hidden until there are real articles; "Alle News" link hidden until /news ships -->
    <SiteNewsSection :posts="site.news" />
    <!-- "Ganze Tabelle" hidden until /tabelle exists (no fullTableHref) -->
    <SiteStandingsPanel
      :class="{ 'pt-16 md:pt-28': !site.news.length }"
      :title="site.standings.title"
      :season="site.standings.season"
      :rows="site.standings.rows"
    />
    <SiteTicketsSection />
    <SitePartnerStrip />
  </main>
</template>
