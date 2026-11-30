<script setup lang="ts">
import type { NodeRenderer } from '@portabletext/vue'
defineProps<{ value?: { _type: 'link'; href?: string }; text: string; markKey?: string; markType: string; renderNode: NodeRenderer }>()
</script>

<template>
  <a :href="value?.href"><slot /></a>
</template>
