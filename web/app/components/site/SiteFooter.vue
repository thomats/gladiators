<script setup lang="ts">
import { site, ui, type Supporter } from '~~/content/site'

const mailto = (subject?: string) =>
  `mailto:${site.contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
const year = new Date().getFullYear()
const links = await useMainNav()
// The local dev server always shows the legal links, so the pages can be checked before they go live.
const showLegalLinks = site.footer.showLegalLinks || import.meta.dev

/**
 * Wide logos get a lower height so they look about as big as square ones while keeping their
 * aspect ratio (square = full height, 2.3:1 ≈ 75 %). Never taller than the base height.
 */
const logoScale = ({ width, height }: Supporter) => Math.min(1, (width / height) ** -0.35).toFixed(3)
</script>

<template>
  <footer id="kontakt" class="on-dark bg-purple text-[16px] text-white">
    <UiContainer class="flex flex-col gap-8 pb-7 pt-12 md:gap-14 md:pb-8 md:pt-[72px]">
      <div class="flex flex-col gap-8 md:flex-row md:flex-wrap md:justify-between md:gap-12">
        <!-- Shield only: the horizontal logo versions don't read well on the purple footer; the shield works on any background -->
        <img
          src="/logo/gladiators-shield.svg"
          :alt="site.name"
          width="135"
          height="143"
          loading="lazy"
          class="h-[95px] w-[90px] shrink-0 md:h-[143px] md:w-[135px]"
        >
        <!-- "Mitglied von" (J+S, Swiss Olympic): between the badge and the link columns -->
        <div v-if="site.footer.supporters.length" class="flex flex-col gap-3 md:flex-1 md:items-center">
          <div class="flex flex-col gap-3 md:gap-4">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.supporters }}</h2>
            <ul class="m-0 flex list-none flex-wrap items-center gap-x-6 gap-y-4 p-0 md:gap-x-8">
              <li v-for="supporter in site.footer.supporters" :key="supporter.name">
                <component
                  :is="supporter.url ? 'a' : 'span'"
                  :href="supporter.url"
                  :target="supporter.url ? '_blank' : undefined"
                  :rel="supporter.url ? 'noopener' : undefined"
                  class="block rounded-sm opacity-90 transition-opacity hover:opacity-100"
                >
                  <img
                    :src="supporter.logo"
                    :alt="supporter.name"
                    :width="supporter.width"
                    :height="supporter.height"
                    loading="lazy"
                    class="h-[calc(2.75rem*var(--logo-scale))] w-auto object-contain md:h-[calc(3.5rem*var(--logo-scale))]"
                    :style="{ '--logo-scale': logoScale(supporter) }"
                  >
                  <span v-if="supporter.url" class="sr-only">{{ ui.footer.newTab }}</span>
                </component>
              </li>
            </ul>
          </div>
        </div>
        <div class="flex flex-col gap-8 md:flex-row md:flex-wrap md:gap-16">
          <div class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.play }}</h2>
            <a :href="mailto(site.footer.trialTrainingSubject)">{{ ui.footer.trialTraining }}</a>
          </div>
          <nav :aria-label="ui.footer.nav" class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.nav }}</h2>
            <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
          </nav>
          <div v-if="site.footer.socialLinks.length" class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.follow }}</h2>
            <a
              v-for="link in site.footer.socialLinks"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener"
            >{{ link.label }}</a>
          </div>
          <div v-if="showLegalLinks" class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.legal }}</h2>
            <div class="flex gap-6 md:flex-col md:gap-2.5">
              <NuxtLink to="/impressum">{{ ui.footer.imprint }}</NuxtLink>
              <NuxtLink to="/datenschutz">{{ ui.footer.privacy }}</NuxtLink>
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-white/25 pt-5 text-[13px] text-silver md:pt-6 md:text-[14px]">
        © {{ year }} {{ site.name }}
      </div>
    </UiContainer>
  </footer>
</template>
