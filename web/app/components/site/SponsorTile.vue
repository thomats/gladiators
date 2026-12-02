<script setup lang="ts">
import { ui } from '~~/content/site'
import type { SanityImageSource } from '~/composables/useSanityImage'

/**
 * Sponsor logo tile (PARTNER-HANDOFF.md §3): lilac, no border, logo centred and contained
 * (max 70% wide, 60% high), never cropped or stretched. The whole tile links to the sponsor.
 * The tile's height (and mobile padding) comes from the page via `class`.
 */
const props = withDefaults(
  defineProps<{
    name: string
    url?: string | null
    logo?: SanityImageSource | null
    /** `sizes` for raster logos: roughly 70% of the tile width */
    sizes: string
    loading?: 'lazy' | 'eager'
  }>(),
  { url: null, logo: null, loading: 'lazy' },
)

const WIDTHS = [160, 320, 480, 640, 960]
const { logoUrl } = useSanityImage()

const image = computed(() => {
  const logo = props.logo
  if (!logo?.asset?._ref) return null
  const dims = sanityImageDimensions(logo)
  if (isSvg(logo)) return { src: logoUrl(logo, 0), srcset: undefined, ...dims }
  const widths = WIDTHS.filter((w) => !dims || w <= dims.width)
  return {
    src: logoUrl(logo, Math.min(dims?.width ?? 480, 480)),
    srcset: widths.length ? widths.map((w) => `${logoUrl(logo, w)} ${w}w`).join(', ') : undefined,
    ...dims,
  }
})
</script>

<template>
  <component
    :is="url ? 'a' : 'div'"
    :href="url ?? undefined"
    :target="url ? '_blank' : undefined"
    :rel="url ? 'sponsored noopener' : undefined"
    class="flex items-center justify-center rounded-sm bg-lilac p-4 no-underline md:p-6"
    :class="{ 'hover:bg-lilac-hover': url }"
  >
    <img
      v-if="image"
      :src="image.src"
      :srcset="image.srcset"
      :sizes="image.srcset ? sizes : undefined"
      :width="image.width"
      :height="image.height"
      :alt="name"
      :loading="loading"
      decoding="async"
      class="size-full max-h-[60%] max-w-[70%] object-contain"
    >
    <span
      v-else
      class="font-display hyphens-auto text-center text-[12px] font-semibold uppercase leading-tight tracking-[0.04em] text-grey [overflow-wrap:break-word] md:text-[15px] md:tracking-[0.08em]"
    >{{ name }}</span>
    <span v-if="url" class="sr-only">{{ ui.partnerPage.newTab }}</span>
  </component>
</template>
