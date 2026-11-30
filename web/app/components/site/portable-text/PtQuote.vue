<script setup lang="ts">
import type { NodeRenderer } from '@portabletext/vue'
import type { NewsPostData } from '~/types/news'

type Quote = Extract<NonNullable<NewsPostData['body']>[number], { _type: 'quote' }>
defineProps<{ value: Quote; index: number; isInline: boolean; renderNode: NodeRenderer }>()
</script>

<template>
  <blockquote>
    <p class="display !leading-[1.05] text-[26px] text-purple md:text-[40px]">«{{ value.text }}»</p>
    <footer v-if="value.attribution" class="label !text-[12px] text-grey">— {{ value.attribution }}</footer>
  </blockquote>
</template>
