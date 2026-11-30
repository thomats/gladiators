<script setup lang="ts">
import { site, ui } from '~~/content/site'

const partnerMailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(site.footer.partnerSubject)}`
</script>

<template>
  <section v-if="site.partners.length" id="partner" class="py-16 md:py-24">
    <UiContainer class="flex flex-col gap-6 md:gap-10">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <UiSectionHeading :overline="ui.partners.overline" size="md">{{ ui.partners.title }}</UiSectionHeading>
        <UiArrowLink :href="partnerMailto" class="hidden md:inline-flex">{{ ui.partners.become }}</UiArrowLink>
      </div>
      <ul class="m-0 grid list-none grid-cols-2 gap-3 p-0 md:flex md:flex-wrap md:gap-4">
        <li
          v-for="partner in site.partners"
          :key="partner.name"
          class="flex h-20 items-center justify-center rounded-sm border border-silver p-4 md:h-[104px] md:flex-[1_1_180px]"
        >
          <component
            :is="partner.url ? 'a' : 'span'"
            :href="partner.url"
            :target="partner.url ? '_blank' : undefined"
            :rel="partner.url ? 'noopener' : undefined"
            class="flex size-full items-center justify-center"
          >
            <img
              :src="partner.logo.src"
              :alt="partner.logo.alt || partner.name"
              :width="partner.logo.width"
              :height="partner.logo.height"
              loading="lazy"
              class="max-h-full max-w-full object-contain"
            >
          </component>
        </li>
      </ul>
      <UiArrowLink :href="partnerMailto" class="md:hidden">{{ ui.partners.become }}</UiArrowLink>
    </UiContainer>
  </section>
</template>
