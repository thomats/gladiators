<script setup lang="ts">
import type { NodeRenderer } from '@portabletext/vue'
import { ui } from '~~/content/site'
import type { NewsPostData } from '~/types/news'

type BodyImage = Extract<NonNullable<NewsPostData['body']>[number], { _type: 'image' }>
// index/isInline/renderNode are passed by @portabletext/vue (unused here)
const props = defineProps<{ value: BodyImage; index: number; isInline: boolean; renderNode: NodeRenderer }>()

const caption = computed(() =>
  [props.value.caption, props.value.credit && `${ui.photoCredit}: ${props.value.credit}`].filter(Boolean).join(' · '),
)
</script>

<template>
  <figure class="flex flex-col gap-2.5">
    <UiSanityPicture :image="value" sizes="(min-width: 768px) 720px, 100vw" class="w-full rounded-sm" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
