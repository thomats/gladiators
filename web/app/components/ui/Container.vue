<script setup lang="ts">
withDefaults(defineProps<{ width?: 'site' | 'wide' | 'prose' }>(), { width: 'site' })
</script>

<template>
  <div
    class="mx-auto w-full px-5 md:px-10"
    :class="{
      'max-w-site': width === 'site',
      'max-w-wide': width === 'wide',
      'max-w-[calc(var(--container-prose)+2.5rem)] md:max-w-[calc(var(--container-prose)+5rem)]': width === 'prose',
    }"
  >
    <slot />
  </div>
</template>
