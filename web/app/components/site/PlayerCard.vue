<script setup lang="ts">
import { ui } from '~~/content/site'
import type { SanityImageSource } from '~/composables/useSanityImage'

/**
 * Roster card (TEAMS-HANDOFF.md §3, design/PlayerCards.dc.html).
 * Players get the purple band with their number; staff don't. Without a photo, a dark
 * striped surface stands in. Minors without consent arrive here already reduced to first name + initial, no photo.
 */
const props = withDefaults(
  defineProps<{
    variant?: 'player' | 'staff'
    firstName: string
    /** Last name, or "N." for minors without consent */
    lastName: string
    /** Position (players) or role (staff) */
    detail: string
    number?: number | null
    photo?: SanityImageSource | null
  }>(),
  { variant: 'player', number: null, photo: null },
)

const { url } = useSanityImage()
const ASPECT = 4 / 5
const WIDTHS = [240, 480, 720]

const image = computed(() => {
  if (!props.photo?.asset?._ref) return null
  return {
    src: url(props.photo, 480, ASPECT),
    srcset: WIDTHS.map((w) => `${url(props.photo!, w, ASPECT)} ${w}w`).join(', '),
    alt: ui.teams.portrait([props.firstName, props.lastName].filter(Boolean).join(' ')),
  }
})
</script>

<template>
  <article class="flex min-w-0 flex-col gap-3">
    <div class="relative aspect-[4/5] overflow-hidden rounded-sm">
      <img
        v-if="image"
        :src="image.src"
        :srcset="image.srcset"
        sizes="(min-width: 1024px) 205px, (min-width: 768px) 30vw, 50vw"
        width="480"
        height="600"
        :alt="image.alt"
        loading="lazy"
        decoding="async"
        class="photo-placeholder absolute inset-0 size-full object-cover"
      >
      <!-- No photo: dark striped surface, as in the design mockups, with a small "Foto folgt" -->
      <div v-else aria-hidden="true" class="photo-placeholder absolute inset-0 flex items-center justify-center">
        <span class="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-silver/80 md:text-[12px]">{{ ui.photoComingSoon }}</span>
      </div>

      <template v-if="variant === 'player'">
        <div
          aria-hidden="true"
          class="absolute inset-x-0 bottom-0 h-[34%] bg-purple [clip-path:polygon(0_38%,100%_0,100%_100%,0_100%)]"
        />
        <span
          v-if="number !== null"
          class="absolute bottom-2 left-3.5 font-display text-[40px] font-extrabold leading-none text-white [font-stretch:62.5%] md:text-[56px]"
        ><span class="sr-only">{{ ui.teams.number }} </span>{{ number }}</span>
      </template>
    </div>

    <div class="flex flex-col gap-1">
      <span
        v-if="firstName"
        class="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-grey md:text-[12px]"
      >{{ firstName }}</span>
      <h3 class="display !leading-none text-[20px] [overflow-wrap:anywhere] md:text-[24px]">{{ lastName }}</h3>
      <span class="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-purple md:text-[12px]">{{ detail }}</span>
    </div>
  </article>
</template>

