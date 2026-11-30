<script setup lang="ts">
import type { NuxtError } from '#app'
import { site, ui } from '~~/content/site'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: `${is404.value ? ui.notFound.title : ui.notFound.errorTitle} – ${site.name}`, robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <main id="main" class="py-16 md:py-28">
      <UiContainer class="flex flex-col items-start gap-6 md:gap-8">
        <UiSectionHeading :overline="String(error.statusCode)" as="h1">
          {{ is404 ? ui.notFound.title : ui.notFound.errorTitle }}
        </UiSectionHeading>
        <p class="m-0 max-w-[620px]">{{ ui.notFound.text }}</p>
        <UiButton href="/" arrow>{{ ui.notFound.home }}</UiButton>
      </UiContainer>
    </main>
  </NuxtLayout>
</template>
