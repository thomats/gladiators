<script setup lang="ts">
import { ui } from '~~/content/site'

/** Pill links between the team pages; only teams that have a page. */
defineProps<{
  teams: { _id: string; slug: string | null; shortName: string | null; name: string | null }[]
  current: string
}>()
</script>

<template>
  <nav :aria-label="ui.teams.switcher" class="flex flex-wrap gap-2">
    <a
      v-for="team in teams"
      :key="team._id"
      :href="`/teams/${team.slug}`"
      :aria-current="team.slug === current ? 'page' : undefined"
      class="label inline-flex min-h-11 items-center rounded-full border-2 px-4 py-2.5 !text-[13px] no-underline md:px-[22px]"
      :class="
        team.slug === current
          ? 'border-purple bg-purple !text-white'
          : 'border-silver bg-white !text-black hover:border-purple hover:!text-purple'
      "
    >{{ team.shortName ?? team.name }}</a>
  </nav>
</template>
