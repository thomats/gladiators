<script setup lang="ts">
withDefaults(
  defineProps<{ overline?: string; size?: 'lg' | 'md'; as?: 'h1' | 'h2' }>(),
  { size: 'lg', as: 'h2' },
)
</script>

<template>
  <div class="flex flex-col gap-3 md:gap-4">
    <span v-if="overline" class="label text-grey">{{ overline }}</span>
    <component
      :is="as"
      class="display text-purple"
      :class="size === 'lg' ? 'text-[40px] md:text-[64px]' : 'text-[36px] md:text-[48px]'"
    >
      <slot />
    </component>
  </div>
</template>
