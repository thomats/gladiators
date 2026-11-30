<script setup lang="ts">
import { site, ui } from '~~/content/site'

const hero = site.hero
// Phones: photo fills the hero. Desktop: photo covers the right ~62%.
const sizes = '(min-width: 1024px) 62vw, 100vw'

// Hero photo is the largest element above the fold: let the browser fetch it early.
if (hero.image) {
  useHead({
    link: [
      hero.image.srcsetAvif
        ? { rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: hero.image.srcsetAvif, imagesizes: sizes, fetchpriority: 'high' }
        : { rel: 'preload', as: 'image', href: hero.image.src, imagesrcset: hero.image.srcset, imagesizes: sizes, fetchpriority: 'high' },
    ],
  })
}
</script>

<template>
  <!-- Fills the screen below the header (64px mobile / 84px desktop), capped for very tall screens -->
  <section
    id="top"
    class="on-dark relative flex min-h-[min(calc(100svh-64px),760px)] flex-col overflow-hidden bg-purple text-white lg:min-h-[min(calc(100svh-84px),1000px)]"
  >
    <template v-if="hero.image">
      <picture>
        <source v-if="hero.image.srcsetAvif" type="image/avif" :srcset="hero.image.srcsetAvif" :sizes="sizes">
        <img
          :src="hero.image.src"
          :srcset="hero.image.srcset"
          :sizes="sizes"
          :alt="hero.image.alt"
          :width="hero.image.width"
          :height="hero.image.height"
          fetchpriority="high"
          class="absolute inset-0 size-full object-cover object-[55%_25%] lg:left-auto lg:w-[62%] lg:object-[40%_20%]"
        >
      </picture>
      <!-- Purple treatment (token purple #4C2A8A = rgb 76 42 138) so the white text stays readable -->
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-[linear-gradient(180deg,rgb(76_42_138/0.6)_0%,rgb(76_42_138/0.75)_45%,rgb(76_42_138/0.94)_100%)] lg:bg-[linear-gradient(90deg,rgb(76_42_138)_38%,rgb(76_42_138/0.75)_52%,rgb(76_42_138/0.15)_75%,rgb(76_42_138/0)_100%)]"
      />
    </template>

    <UiContainer class="relative flex flex-1 items-end lg:items-center">
      <div class="flex flex-col gap-5 pb-14 pt-[120px] md:gap-7 md:pb-24 md:pt-40 lg:py-24">
        <span class="label text-silver">
          <span class="md:hidden">{{ hero.overlineShort }}</span>
          <span class="hidden md:inline">{{ hero.overline }}</span>
        </span>
        <!-- min(): keeps each line on one line on narrow phones (60px from 462px up) -->
        <h1 class="display max-w-[900px] text-[min(60px,13vw)] text-white md:text-[96px] xl:text-[120px]">
          <span class="block whitespace-nowrap">{{ hero.title[0] }}</span>
          <span class="block whitespace-nowrap">{{ hero.title[1] }}</span>
        </h1>
        <p class="m-0 max-w-[620px] text-silver md:text-[21px]">{{ hero.text }}</p>
        <div class="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <UiButton
            :href="site.tickets.ticketShopUrl ?? '/#tickets'"
            :external="Boolean(site.tickets.ticketShopUrl)"
            variant="inverse"
          >{{ ui.hero.tickets }}</UiButton>
          <UiButton href="/#tabelle" variant="outline">{{ ui.hero.standings }}</UiButton>
        </div>
      </div>
    </UiContainer>
  </section>
</template>
