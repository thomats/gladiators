<script setup lang="ts">
import { site, ui } from '~~/content/site'

const t = site.tickets
const game = t.nextHomeGame
</script>

<template>
  <section id="tickets" class="pb-16 md:pb-28">
    <UiContainer class="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center md:gap-16">
      <div class="flex flex-col gap-6 md:flex-[1_1_380px] md:gap-7" :class="{ 'max-w-[720px]': !t.image }">
        <UiSectionHeading :overline="t.label">
          {{ game ? t.title : t.offSeason.title }}
        </UiSectionHeading>

        <p v-if="!game" class="m-0">{{ t.offSeason.text }}</p>

        <!-- Mobile: photo sits between heading and details -->
        <UiPhotoAccent v-if="t.image" side="right" class="md:hidden">
          <picture>
            <source v-if="t.image.srcsetAvif" type="image/avif" :srcset="t.image.srcsetAvif" sizes="100vw">
            <img
              :src="t.image.src"
              :srcset="t.image.srcset"
              sizes="100vw"
              :alt="t.image.alt"
              :width="t.image.width"
              :height="t.image.height"
              loading="lazy"
              class="aspect-[3/2] w-full rounded-sm object-cover"
            >
          </picture>
        </UiPhotoAccent>

        <dl class="m-0 flex flex-col text-[16px] md:text-[18px]">
          <!-- Always shown; "TBD" (purple) until the next home game is entered in site.ts -->
          <div class="flex justify-between gap-4 border-t border-silver py-3 md:py-3.5">
            <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.tickets.nextHomeGame }}</dt>
            <dd v-if="game" class="m-0 text-right font-semibold">{{ formatDate(game.date) }} · {{ game.kickoff }}</dd>
            <dd v-else class="m-0 text-right font-semibold text-purple">{{ ui.tickets.tbd }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-silver py-3 md:py-3.5">
            <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.tickets.opponent }}</dt>
            <dd v-if="game" class="m-0 text-right font-semibold">{{ game.opponent }}</dd>
            <dd v-else class="m-0 text-right font-semibold text-purple">{{ ui.tickets.tbd }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-y border-silver py-3 md:py-3.5">
            <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.tickets.venue }}</dt>
            <dd class="m-0 text-right font-semibold">{{ game?.venue ?? site.homeVenue }}</dd>
          </div>
        </dl>

        <div v-if="t.ticketShopUrl">
          <UiButton :href="t.ticketShopUrl" external arrow class="w-full sm:w-auto">{{ ui.tickets.shop }}</UiButton>
        </div>
      </div>

      <UiPhotoAccent v-if="t.image" side="right" class="hidden md:block md:flex-[1.4_1_480px]">
        <picture>
          <source
            v-if="t.image.srcsetAvif"
            type="image/avif"
            :srcset="t.image.srcsetAvif"
            sizes="(min-width: 1200px) 640px, 55vw"
          >
          <img
            :src="t.image.src"
            :srcset="t.image.srcset"
            sizes="(min-width: 1200px) 640px, 55vw"
            :alt="t.image.alt"
            :width="t.image.width"
            :height="t.image.height"
            loading="lazy"
            class="aspect-[3/2] w-full rounded-sm object-cover"
          >
        </picture>
      </UiPhotoAccent>
    </UiContainer>
  </section>
</template>
