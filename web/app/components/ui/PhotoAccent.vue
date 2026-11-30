<script setup lang="ts">
/**
 * Signature element: purple block with one slanted edge behind a photo.
 * Use only behind real photos, at most twice per page, alternating sides.
 */
withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    color?: 'purple' | 'silver' | 'lilac'
  }>(),
  { side: 'left', color: 'purple' },
)
</script>

<template>
  <div
    class="relative"
    :class="side === 'left' ? 'py-5 pl-5 md:py-8 md:pl-8' : 'py-5 pr-5 md:py-10 md:pr-10'"
  >
    <div
      aria-hidden="true"
      class="absolute inset-y-0 w-[72%] rounded-sm"
      :class="[
        side === 'left'
          ? 'left-0 [clip-path:polygon(0_0,100%_0,78%_100%,0_100%)]'
          : 'right-0 [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]',
        { 'bg-purple': color === 'purple', 'bg-silver': color === 'silver', 'bg-lilac': color === 'lilac' },
      ]"
    />
    <div class="relative">
      <slot />
    </div>
  </div>
</template>
