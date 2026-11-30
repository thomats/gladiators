<script setup lang="ts">
import { ui } from '~~/content/site'
import type { NewsTeaserData } from '~/types/news'

const props = defineProps<{ posts: NewsTeaserData[] }>()
const featured = computed(() => props.posts[0])
const more = computed(() => props.posts.slice(1, 3))
</script>

<template>
  <section v-if="featured" id="news" class="py-16 md:py-28">
    <UiContainer class="flex flex-col gap-6 md:gap-12">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <UiSectionHeading :overline="ui.news.overline">{{ ui.news.title }}</UiSectionHeading>
        <UiArrowLink href="/news">
          <span class="md:hidden">{{ ui.news.allShort }}</span>
          <span class="hidden md:inline">{{ ui.news.all }}</span>
        </UiArrowLink>
      </div>

      <!-- Only one post: photo beside the text, so a lone teaser doesn't fill the whole screen -->
      <SiteNewsTeaser v-if="!more.length" :post="featured" variant="lead" />
      <div v-else class="flex flex-col gap-5 md:flex-row md:flex-wrap md:gap-8">
        <SiteNewsTeaser :post="featured" variant="featured" class="md:flex-[999_1_560px]" />
        <!-- md:pt-8 lines the small photos up with the featured photo (PhotoAccent offset) -->
        <div class="flex flex-col gap-5 md:flex-[1_1_340px] md:gap-8 md:pt-8">
          <SiteNewsTeaser v-for="post in more" :key="post._id" :post="post" variant="card" />
        </div>
      </div>
    </UiContainer>
  </section>
</template>
