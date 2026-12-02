<script setup lang="ts">
/**
 * Link styled as a button.
 * - primary: purple bg / white text (on light backgrounds)
 * - inverse: white bg / purple text (on purple or black)
 * - outline: 2px silver border, white text (on dark)
 * - secondary: 2px purple border, purple text (on light backgrounds)
 */
withDefaults(
  defineProps<{
    href: string
    variant?: 'primary' | 'inverse' | 'outline' | 'secondary'
    arrow?: boolean
    external?: boolean
  }>(),
  { variant: 'primary', arrow: false, external: false },
)
</script>

<template>
  <a
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    class="label inline-flex min-h-11 items-center justify-center gap-2.5 rounded-sm px-6 py-4 text-center !text-[14px] no-underline md:px-8 md:!text-[15px]"
    :class="{
      'bg-purple !text-white hover:bg-black': variant === 'primary',
      'bg-white !text-purple hover:bg-lilac': variant === 'inverse',
      'border-2 border-silver !text-white hover:border-white': variant === 'outline',
      'border-2 border-purple !text-purple hover:border-black hover:!text-black': variant === 'secondary',
    }"
  >
    <slot />
    <UiArrowIcon v-if="arrow" />
  </a>
</template>
