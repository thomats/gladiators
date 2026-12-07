<script setup lang="ts">
import type { NuxtError } from '#app'
import { site, ui } from '~~/content/site'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
const t = ui.notFound

const copy = computed(() =>
  is404.value
    ? { overline: t.overline, title: t.title, lead: t.lead, text: t.text, meta: t.metaTitle }
    : { overline: `${t.errorOverline} ${props.error.statusCode}`, title: t.errorTitle, lead: t.errorLead, text: t.errorText, meta: t.errorMetaTitle },
)

useSeoMeta({ title: () => `${copy.value.meta} – ${site.name}`, robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <main id="main" class="overflow-hidden">
      <UiContainer class="relative isolate flex flex-col items-start gap-5 py-20 md:gap-7 md:py-36">
        <!-- Decorative status code behind the text, its right edge aligned with the content column
             (inset by the container padding); on narrower screens it sits behind the heading -->
        <span
          aria-hidden="true"
          class="display pointer-events-none absolute right-5 -z-10 top-1/2 -translate-y-1/2 select-none text-[220px] leading-none text-lilac [font-stretch:75%] md:right-10 md:text-[440px] lg:text-[520px]"
        >{{ error.statusCode }}</span>
        <span class="label text-grey">{{ copy.overline }}</span>
        <h1 class="display text-[72px] leading-[0.9] text-purple md:text-[140px]">{{ copy.title }}</h1>
        <p class="display m-0 max-w-[640px] text-[24px] text-black md:text-[36px]">{{ copy.lead }}</p>
        <p class="m-0 max-w-[560px] md:text-[19px]">{{ copy.text }}</p>
        <div class="mt-2 flex flex-wrap gap-3 md:mt-4 md:gap-4">
          <UiButton href="/" arrow>{{ t.home }}</UiButton>
          <UiButton href="/kontakt" variant="secondary">{{ t.contact }}</UiButton>
        </div>
      </UiContainer>
    </main>
  </NuxtLayout>
</template>
