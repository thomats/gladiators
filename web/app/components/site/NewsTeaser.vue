<script setup lang="ts">
import { newsCategoryLabels, ui } from '~~/content/site'
import type { NewsTeaserData } from '~/types/news'

const props = withDefaults(
  defineProps<{
    post: NewsTeaserData
    /**
     * featured: landing page, photo with PhotoAccent above the text
     * lead:     /news, photo with PhotoAccent beside the text, "Weiterlesen"
     * card:     thumbnail row on phones, stacked card from md up
     */
    variant: 'featured' | 'lead' | 'card'
    headingLevel?: 'h2' | 'h3'
    /** card only: 26px instead of 24px headline on desktop (/news grid) */
    large?: boolean
    /** Photo is above the fold (top of /news): load it immediately */
    priority?: boolean
  }>(),
  { headingLevel: 'h3', large: false, priority: false },
)

const meta = computed(() =>
  [
    props.post.publishedAt && formatDate(props.post.publishedAt),
    props.post.category && newsCategoryLabels[props.post.category],
  ]
    .filter(Boolean)
    .join(' · '),
)
</script>

<template>
  <a
    :href="`/news/${post.slug}`"
    class="group flex !text-black no-underline"
    :class="{
      'flex-col gap-3.5 md:gap-5': variant === 'featured',
      'flex-col gap-3.5 md:flex-row md:flex-wrap md:items-center md:gap-14': variant === 'lead',
      'items-center gap-4 border-t border-silver pt-5 md:flex-col md:items-stretch md:gap-3.5 md:border-0 md:pt-0':
        variant === 'card',
    }"
  >
    <UiPhotoAccent v-if="variant !== 'card'" side="left" :class="{ 'md:flex-[1.4_1_520px]': variant === 'lead' }">
      <UiSanityPicture
        :image="post.coverImage"
        :aspect="16 / 9"
        :sizes="variant === 'lead' ? '(min-width: 1200px) 640px, (min-width: 768px) 55vw, 100vw' : '(min-width: 1200px) 740px, (min-width: 768px) 60vw, 100vw'"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined"
        class="aspect-video w-full rounded-sm"
      />
    </UiPhotoAccent>
    <UiSanityPicture
      v-else
      :image="post.coverImage"
      :aspect="16 / 9"
      sizes="(min-width: 1200px) 380px, (min-width: 768px) 45vw, 112px"
      class="h-[76px] w-28 shrink-0 rounded-sm md:aspect-video md:h-auto md:w-full"
    />

    <div
      class="flex flex-col"
      :class="{
        'gap-3': variant === 'featured',
        'gap-3.5 md:flex-[1_1_360px] md:gap-[18px]': variant === 'lead',
        'gap-1.5 md:gap-3.5': variant === 'card',
      }"
    >
      <span v-if="meta" class="label !text-[11px] text-grey md:!text-[12px]">{{ meta }}</span>
      <component
        :is="headingLevel"
        class="display transition-colors group-hover:text-purple"
        :class="{
          'text-[28px] md:text-[40px]': variant === 'featured',
          'text-[30px] md:text-[48px]': variant === 'lead',
          'text-[19px]': variant === 'card',
          'md:text-[26px]': variant === 'card' && large,
          'md:text-[24px]': variant === 'card' && !large,
        }"
      >
        {{ post.title }}
      </component>
      <p v-if="variant !== 'card' && post.lead" class="m-0 text-[16px] text-grey md:text-[18px]">{{ post.lead }}</p>
      <span v-if="variant === 'lead'" class="label hidden items-center gap-2.5 !text-[14px] text-purple md:inline-flex">
        {{ ui.news.readMore }} <UiArrowIcon />
      </span>
    </div>
  </a>
</template>
