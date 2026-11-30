<script setup lang="ts">
import type { PortableTextComponents } from '@portabletext/vue'
import type { NewsPostData } from '~/types/news'
import PtImage from './portable-text/PtImage.vue'
import PtLink from './portable-text/PtLink.vue'
import PtQuote from './portable-text/PtQuote.vue'

defineProps<{ value: NonNullable<NewsPostData['body']> }>()

const components: PortableTextComponents = {
  types: { image: PtImage, quote: PtQuote },
  marks: { link: PtLink },
}
</script>

<template>
  <SiteArticleBody>
    <SanityContent :value="value" :components="components" />
  </SiteArticleBody>
</template>
