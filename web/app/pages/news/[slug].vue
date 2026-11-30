<script setup lang="ts">
import { NEWS_POST_QUERY } from '~/queries/news'
import type { NEWS_POST_QUERY_RESULT } from '~/types/sanity.types'

const route = useRoute()
const { data: post } = await useSanityQuery<NEWS_POST_QUERY_RESULT>(NEWS_POST_QUERY, {
  slug: route.params.slug as string,
})

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Artikel nicht gefunden', fatal: true })
}
</script>

<template>
  <!-- TODO: minimal Sanity smoke test; replace with the designed ArticleBody -->
  <article v-if="post">
    <h1>{{ post.title }}</h1>
    <p>{{ post.lead }}</p>
    <SanityContent v-if="post.body" :value="post.body" />
  </article>
</template>
