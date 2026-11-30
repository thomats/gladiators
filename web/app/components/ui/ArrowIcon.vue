<script setup lang="ts">
withDefaults(defineProps<{ direction?: 'right' | 'left' }>(), { direction: 'right' })
</script>

<template>
  <svg
    aria-hidden="true"
    width="22"
    height="12"
    viewBox="0 0 22 12"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    class="shrink-0"
  >
    <path v-if="direction === 'right'" d="M0 6h20M15 1l5 5-5 5" />
    <path v-else d="M22 6H2M7 1L2 6l5 5" />
  </svg>
</template>
