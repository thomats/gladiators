<script setup lang="ts">
import type { LegalPage } from '~~/content/legal'
import { site } from '~~/content/site'

const props = defineProps<{ page: LegalPage }>()

useSeoMeta({
  title: `${props.page.title} – ${site.name}`,
  description: props.page.description,
})
</script>

<template>
  <main id="main" class="py-16 md:py-24">
    <UiContainer width="prose" class="flex flex-col gap-10 md:gap-14">
      <UiSectionHeading overline="Rechtliches" as="h1">{{ page.title }}</UiSectionHeading>
      <SiteArticleBody>
        <template v-for="(section, i) in page.sections" :key="i">
          <h2 v-if="section.heading">{{ section.heading }}</h2>
          <address v-if="section.address" class="not-italic">
            <span v-for="line in section.address" :key="line" class="block">{{ line }}</span>
          </address>
          <p v-for="(paragraph, j) in section.paragraphs" :key="j">{{ paragraph }}</p>
          <p v-if="section.todo" class="rounded-sm border-2 border-dashed border-silver bg-lilac px-4 py-3 font-mono text-[14px] text-purple">
            TODO: {{ section.todo }}
          </p>
        </template>
      </SiteArticleBody>
    </UiContainer>
  </main>
</template>
