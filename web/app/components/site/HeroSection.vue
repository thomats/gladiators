<script setup lang="ts">
import { site, ui } from '~~/content/site'

const hero = site.hero
</script>

<template>
  <section id="top" class="on-dark relative overflow-hidden bg-black text-white">
    <template v-if="hero.image">
      <img
        :src="hero.image.src"
        :alt="hero.image.alt"
        :width="hero.image.width"
        :height="hero.image.height"
        fetchpriority="high"
        class="absolute inset-0 size-full object-cover"
      >
      <!-- Dark treatment so white text stays readable -->
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
    </template>

    <UiContainer class="relative flex items-center justify-between gap-12">
      <div class="flex flex-col gap-5 pb-14 pt-[120px] md:gap-7 md:pb-24 md:pt-40">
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
          <UiButton href="/#tickets" variant="inverse">{{ ui.hero.tickets }}</UiButton>
          <UiButton href="/#tabelle" variant="outline">{{ ui.hero.standings }}</UiButton>
        </div>
      </div>

      <!-- No photo yet: show the crest instead (the shield works on any background) -->
      <img
        v-if="!hero.image"
        src="/logo/gladiators-shield.svg"
        alt=""
        width="300"
        height="317"
        class="hidden h-[317px] w-[300px] shrink-0 lg:block"
      >
    </UiContainer>
  </section>
</template>
