<script setup lang="ts">
import { site, ui } from '~~/content/site'

const mailto = (subject?: string) =>
  `mailto:${site.contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
const year = new Date().getFullYear()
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
        <div class="flex flex-col gap-8 md:flex-row md:flex-wrap md:gap-16">
          <div class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.play }}</h2>
            <a :href="mailto(site.footer.trialTrainingSubject)">{{ ui.footer.trialTraining }}</a>
          </div>
          <div class="flex flex-col gap-2 md:gap-2.5">
            <h2 class="label !text-[11px] text-silver md:!text-[12px]">{{ ui.footer.contact }}</h2>
            <address class="flex flex-col not-italic">
              <span v-for="line in site.postalAddress" :key="line">{{ line }}</span>
            </address>
            <a :href="mailto()">{{ site.contactEmail }}</a>
          </div>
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
          <div v-if="site.footer.showLegalLinks" class="flex flex-col gap-2 md:gap-2.5">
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
