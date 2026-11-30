<script setup lang="ts">
import type { SanityImageSource } from '~/composables/useSanityImage'

/**
 * Responsive Sanity image (modern formats via auto=format, hotspot/crop respected).
 * Always renders width/height so the layout doesn't shift.
 */
const props = withDefaults(
  defineProps<{
    image: (SanityImageSource & { alt?: string | null }) | null | undefined
    /** width / height; omit to keep the original proportions */
    aspect?: number
    /** `sizes` attribute, e.g. '(min-width: 768px) 380px, 100vw' */
    sizes: string
    loading?: 'lazy' | 'eager'
    fetchpriority?: 'high' | 'low' | 'auto'
  }>(),
  { aspect: undefined, loading: 'lazy', fetchpriority: undefined },
)

const WIDTHS = [160, 320, 480, 640, 800, 1024, 1280, 1600, 2000]
const { url } = useSanityImage()

const picture = computed(() => {
  const image = props.image
  if (!image?.asset?._ref) return null
  const original = sanityImageDimensions(image)
  const maxWidth = original?.width ?? 2000
  const aspect = props.aspect ?? (original ? original.width / original.height : 16 / 9)
  const widths = WIDTHS.filter((w) => w < maxWidth).concat(Math.min(maxWidth, 2000))
  const largest = widths[widths.length - 1]!
  return {
    src: url(image, Math.min(largest, 1280), props.aspect),
    srcset: widths.map((w) => `${url(image, w, props.aspect)} ${w}w`).join(', '),
    width: largest,
    height: Math.round(largest / aspect),
  }
})
</script>

<template>
  <img
    v-if="picture"
    :src="picture.src"
    :srcset="picture.srcset"
    :sizes="sizes"
    :width="picture.width"
    :height="picture.height"
    :alt="image?.alt ?? ''"
    :loading="loading"
    :fetchpriority="fetchpriority"
    decoding="async"
    class="bg-lilac object-cover"
  >
  <!-- No image: neutral block keeps the layout (cover images are required in the Studio) -->
  <div v-else aria-hidden="true" class="bg-lilac" :style="{ aspectRatio: aspect ?? 16 / 9 }" />
</template>
