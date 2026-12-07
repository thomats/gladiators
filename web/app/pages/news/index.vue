<script setup lang="ts">
import { newsCategoryLabels, site, ui } from '~~/content/site'
import { NEWS_LIST_QUERY } from '~/queries/news'
import type { NewsCategory } from '~/types/news'
import type { NEWS_LIST_QUERY_RESULT } from '~/types/sanity.types'

const PAGE_SIZE = 6

const { data } = await useSanityQuery<NEWS_LIST_QUERY_RESULT>(NEWS_LIST_QUERY, undefined, { key: 'news-list' })
const posts = computed(() => data.value ?? [])

// No published posts → this page doesn't exist (it is also left out of the static build).
if (!posts.value.length) {
  throw createError({ statusCode: 404, statusMessage: ui.notFound.metaTitle, fatal: true })
}

// Only offer filters for categories that actually have posts.
const categories = computed(() =>
  (Object.keys(newsCategoryLabels) as NewsCategory[]).filter((c) => posts.value.some((p) => p.category === c)),
)
const active = ref<NewsCategory | 'all'>('all')
const visible = ref(PAGE_SIZE)

const filtered = computed(() =>
  active.value === 'all' ? posts.value : posts.value.filter((p) => p.category === active.value),
)
const lead = computed(() => filtered.value[0])
const rest = computed(() => filtered.value.slice(1, 1 + visible.value))
const hasMore = computed(() => filtered.value.length - 1 > visible.value)

function select(category: NewsCategory | 'all') {
  active.value = category
  visible.value = PAGE_SIZE
}

const title = `${ui.news.metaTitle} – ${site.name}`
useSeoMeta({
  title,
  description: ui.news.metaDescription,
  ogTitle: title,
  ogDescription: ui.news.metaDescription,
  ogType: 'website',
  ogUrl: `${site.url}/news`,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage: `${site.url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: `${site.url}/news` }] })
</script>

<template>
  <main id="main">
    <UiContainer class="flex flex-col gap-7 pb-7 pt-12 md:gap-8 md:pb-14 md:pt-24">
      <div class="flex flex-col gap-3 md:gap-4">
        <span class="label text-grey">{{ ui.news.overline }}</span>
        <h1 class="display text-[56px] text-purple md:text-[96px]">{{ ui.news.title }}</h1>
      </div>

      <!-- Filter chips (client-side over the static list); hidden when there is only one category -->
      <div
        v-if="categories.length > 1"
        role="group"
        :aria-label="ui.news.filterLabel"
        class="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:gap-2.5 md:overflow-visible md:px-0"
      >
        <button
          v-for="chip in ['all', ...categories] as const"
          :key="chip"
          type="button"
          class="label min-h-11 shrink-0 cursor-pointer rounded-full border-2 px-4 py-2.5 !text-[13px] transition-colors md:px-5"
          :class="
            active === chip
              ? 'border-purple bg-purple text-white'
              : 'border-silver bg-white text-black hover:border-purple hover:text-purple'
          "
          :aria-pressed="active === chip"
          @click="select(chip)"
        >
          {{ chip === 'all' ? ui.news.filterAll : newsCategoryLabels[chip] }}
        </button>
      </div>
    </UiContainer>

    <template v-if="lead">
      <section :aria-label="ui.news.latest" class="pb-5 md:pb-24">
        <UiContainer>
          <SiteNewsTeaser :key="lead._id" :post="lead" variant="lead" heading-level="h2" priority />
        </UiContainer>
      </section>

      <section v-if="rest.length" :aria-label="ui.news.moreArticles" class="md:border-t md:border-silver">
        <UiContainer class="flex flex-col gap-10 pb-16 md:gap-16 md:pb-28 md:pt-[72px]">
          <div class="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:grid-cols-3">
            <SiteNewsTeaser v-for="post in rest" :key="post._id" :post="post" variant="card" large />
          </div>
          <div v-if="hasMore" class="flex justify-center">
            <button
              type="button"
              class="label min-h-11 w-full cursor-pointer rounded-sm border-2 border-purple bg-white px-8 py-4 !text-[14px] text-purple transition-colors hover:bg-purple hover:text-white md:w-auto"
              @click="visible += PAGE_SIZE"
            >
              {{ ui.news.loadMore }}
            </button>
          </div>
        </UiContainer>
      </section>
      <div v-else class="pb-11 md:pb-4" />
    </template>
    <UiContainer v-else class="pb-16 md:pb-28">
      <p class="m-0 text-grey">{{ ui.news.empty }}</p>
    </UiContainer>
  </main>
</template>
