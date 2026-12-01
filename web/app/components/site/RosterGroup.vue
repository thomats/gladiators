<script setup lang="ts">
/** One roster block (Offense, Defense, …): heading with count, then a 2/3/5-column card grid. */
defineProps<{ title: string; count: string }>()
</script>

<template>
  <section :aria-label="title" class="flex flex-col gap-5 md:gap-7">
    <div class="flex items-baseline gap-3.5 border-b border-silver pb-3">
      <h2 class="display text-[28px] text-purple md:text-[40px]">{{ title }}</h2>
      <span class="label text-grey">{{ count }}</span>
    </div>
    <div class="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-5">
      <slot />
    </div>
  </section>
</template>
