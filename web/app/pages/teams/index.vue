<script setup lang="ts">
import { ui } from '~~/content/site'

// No overview page: /teams goes to the first team (in the static build: a redirect page).
const teams = await useTeams()
const first = teams.value[0]
if (!first) throw createError({ statusCode: 404, statusMessage: ui.notFound.metaTitle, fatal: true })
await navigateTo(`/teams/${first.slug}`, { redirectCode: 301 })
</script>

<template>
  <div />
</template>
