<script setup lang="ts">
import { newsCategoryLabels, site, ui } from '~~/content/site'
import { NEWS_POST_QUERY } from '~/queries/news'
import type { NEWS_POST_QUERY_RESULT } from '~/types/sanity.types'

const route = useRoute()
const slug = route.params.slug as string

const { data: post } = await useSanityQuery<NEWS_POST_QUERY_RESULT>(NEWS_POST_QUERY, { slug })

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: ui.notFound.metaTitle, fatal: true })
}

const meta = computed(() =>
  [
    post.value?.publishedAt && formatDate(post.value.publishedAt),
    post.value?.category && newsCategoryLabels[post.value.category],
  ]
    .filter(Boolean)
    .join(' · '),
)
const coverCredit = computed(() => post.value?.coverImage?.credit && `${ui.photoCredit}: ${post.value.coverImage.credit}`)

// Social preview: cover cropped around its hotspot to 1200×630, otherwise the site image.
const { url: imageUrl } = useSanityImage()
const pageUrl = `${site.url}/news/${slug}`
const title = `${post.value.title} – ${site.name}`
const ogImage = post.value.coverImage?.asset ? imageUrl(post.value.coverImage, 1200, 1200 / 630) : `${site.url}/og-image.png`

useSeoMeta({
  title,
  description: post.value.lead ?? undefined,
  ogTitle: post.value.title ?? undefined,
  ogDescription: post.value.lead ?? undefined,
  ogType: 'article',
  ogUrl: pageUrl,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: post.value.coverImage?.alt ?? site.name,
  articlePublishedTime: post.value.publishedAt ?? undefined,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: pageUrl }] })
</script>

<template>
  <main v-if="post" id="main">
    <article>
      <!--
        Starts at the same left edge as the body text (720px column below the image), but may run
        wider to the right, up to the edge of the 1200px site container: 50vw + 320px = distance from
        the column's left edge to the container's right content edge, capped at 920px.
      -->
      <UiContainer width="prose">
        <header
          class="flex flex-col gap-5 pb-8 pt-10 md:w-[max(100%,min(920px,calc(50vw_+_320px)))] md:gap-7 md:pb-14 md:pt-[88px]"
        >
          <div>
            <UiArrowLink href="/news" icon-first direction="left" class="!text-[13px]">{{ ui.news.all }}</UiArrowLink>
          </div>
          <span v-if="meta" class="label !text-[12px] text-grey">{{ meta }}</span>
          <h1 class="display break-words text-[44px] text-purple md:text-[64px] lg:text-[80px]">{{ post.title }}</h1>
          <p v-if="post.lead" class="m-0 max-w-[760px] text-[19px] leading-normal md:text-[23px]">{{ post.lead }}</p>
        </header>
      </UiContainer>

      <UiContainer>
        <figure v-if="post.coverImage?.asset" class="m-0 pr-5 md:pr-0">
          <UiPhotoAccent side="left" class="md:!py-10 md:!pl-10">
            <UiSanityPicture
              :image="post.coverImage"
              :aspect="16 / 9"
              sizes="(min-width: 1200px) 1080px, 100vw"
              loading="eager"
              fetchpriority="high"
              class="aspect-video w-full rounded-sm"
            />
          </UiPhotoAccent>
          <figcaption v-if="coverCredit" class="pl-5 pt-3 text-[14px] text-grey md:pl-10">{{ coverCredit }}</figcaption>
        </figure>
      </UiContainer>

      <UiContainer width="prose" class="pb-14 pt-10 md:pb-24 md:pt-[72px]">
        <SiteNewsBody v-if="post.body?.length" :value="post.body" />
      </UiContainer>
    </article>

    <section v-if="post.more.length" :aria-label="ui.news.more" class="border-t border-silver">
      <UiContainer class="flex flex-col gap-7 pb-16 pt-14 md:gap-12 md:pb-28 md:pt-24">
        <div class="flex items-end justify-between gap-4">
          <h2 class="display text-[36px] text-purple md:text-[48px]">{{ ui.news.more }}</h2>
          <UiArrowLink href="/news">{{ ui.news.all }}</UiArrowLink>
        </div>
        <div class="flex flex-col gap-5 md:grid md:grid-cols-3 md:gap-8">
          <SiteNewsTeaser v-for="item in post.more" :key="item._id" :post="item" variant="card" />
        </div>
      </UiContainer>
    </section>
  </main>
</template>
