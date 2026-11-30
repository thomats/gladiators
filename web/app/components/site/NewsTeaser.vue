<script setup lang="ts">
import { newsCategoryLabels, type NewsTeaser } from '~~/content/site'

const props = defineProps<{
  post: NewsTeaser
  /** featured: large with PhotoAccent · small: stacked card · row: thumbnail list (mobile) */
  variant: 'featured' | 'small' | 'row'
}>()

const meta = computed(
  () => `${formatDate(props.post.publishedAt)} · ${newsCategoryLabels[props.post.category]}`,
)
</script>

<template>
  <a
    :href="`/news/${post.slug}`"
    class="group flex !text-black no-underline"
    :class="{
      'flex-col gap-3.5 md:gap-5': variant === 'featured',
      'flex-col gap-4': variant === 'small',
      'items-center gap-4 border-t border-silver pt-5': variant === 'row',
    }"
  >
    <UiPhotoAccent v-if="variant === 'featured'" side="left">
      <img
        :src="post.coverImage.src"
        :alt="post.coverImage.alt"
        :width="post.coverImage.width"
        :height="post.coverImage.height"
        loading="lazy"
        class="aspect-video w-full rounded-sm object-cover"
      >
    </UiPhotoAccent>
    <img
      v-else
      :src="post.coverImage.src"
      :alt="post.coverImage.alt"
      :width="post.coverImage.width"
      :height="post.coverImage.height"
      loading="lazy"
      class="rounded-sm object-cover"
      :class="variant === 'row' ? 'h-[76px] w-28 shrink-0' : 'aspect-video w-full'"
    >

    <div class="flex flex-col" :class="variant === 'row' ? 'gap-1.5' : 'gap-3'">
      <span class="label !text-[11px] text-grey md:!text-[12px]">{{ meta }}</span>
      <h3
        class="display transition-colors group-hover:text-purple"
        :class="{
          'text-[28px] md:text-[40px]': variant === 'featured',
          'text-[19px] md:text-[24px]': variant === 'small',
          'text-[19px]': variant === 'row',
        }"
      >
        {{ post.title }}
      </h3>
      <p v-if="variant === 'featured'" class="m-0 text-[16px] text-grey md:text-[18px]">{{ post.lead }}</p>
    </div>
  </a>
</template>
