<script setup lang="ts">
import { NEWS_LIST_QUERY } from '~/queries/news'
import type { NEWS_LIST_QUERY_RESULT } from '~/types/sanity.types'

const { data: posts } = await useSanityQuery<NEWS_LIST_QUERY_RESULT>(NEWS_LIST_QUERY)
</script>

<template>
  <!-- TODO: minimal Sanity smoke test; replace with the designed news list -->
  <main>
    <h1>News</h1>
    <ul v-if="posts?.length">
      <li v-for="post in posts" :key="post._id">
        <NuxtLink :to="`/news/${post.slug}`">{{ post.title }}</NuxtLink>
      </li>
    </ul>
    <p v-else>Noch keine News.</p>
  </main>
</template>
