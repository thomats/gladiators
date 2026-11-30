<script setup lang="ts">
import { ui, type NewsTeaser } from '~~/content/site'

const props = defineProps<{ posts: NewsTeaser[]; showAllLink?: boolean }>()
const featured = computed(() => props.posts[0])
const more = computed(() => props.posts.slice(1, 3))
</script>

<template>
  <section v-if="featured" id="news" class="py-16 md:py-28">
    <UiContainer class="flex flex-col gap-6 md:gap-12">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <UiSectionHeading :overline="ui.news.overline">{{ ui.news.title }}</UiSectionHeading>
        <UiArrowLink v-if="showAllLink" href="/news">
          <span class="md:hidden">{{ ui.news.allShort }}</span>
          <span class="hidden md:inline">{{ ui.news.all }}</span>
        </UiArrowLink>
      </div>

      <div class="flex flex-col gap-5 md:flex-row md:flex-wrap md:gap-8">
        <SiteNewsTeaser :post="featured" variant="featured" class="md:flex-[999_1_560px]" />
        <!-- pt-8 lines the small photos up with the featured photo (PhotoAccent offset) -->
        <div v-if="more.length" class="hidden flex-col gap-8 pt-8 md:flex md:flex-[1_1_340px]">
          <SiteNewsTeaser v-for="post in more" :key="post.slug" :post="post" variant="small" />
        </div>
        <div v-if="more.length" class="flex flex-col gap-5 md:hidden">
          <SiteNewsTeaser v-for="post in more" :key="post.slug" :post="post" variant="row" />
        </div>
      </div>
    </UiContainer>
  </section>
</template>
