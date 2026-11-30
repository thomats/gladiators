<script setup lang="ts">
withDefaults(defineProps<{ href: string; iconFirst?: boolean }>(), { iconFirst: false })
</script>

<template>
  <a :href="href" class="label inline-flex min-h-11 items-center gap-2.5 !text-[13px] no-underline md:!text-[14px]">
    <UiArrowIcon v-if="iconFirst" />
    <slot />
    <UiArrowIcon v-if="!iconFirst" />
  </a>
</template>
