import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImageAssetReference, SanityImageCrop, SanityImageHotspot } from '~/types/sanity.types'

export interface SanityImageSource {
  asset?: SanityImageAssetReference | null
  hotspot?: SanityImageHotspot | null
  crop?: SanityImageCrop | null
}

/** Original pixel size, read from the asset id: image-<hash>-<w>x<h>-<ext> */
export function sanityImageDimensions(image: SanityImageSource): { width: number; height: number } | null {
  const match = /-(\d+)x(\d+)-[a-z]+$/.exec(image.asset?._ref ?? '')
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null
}

/** URL builder bound to the configured project/dataset; respects hotspot and crop. */
export function useSanityImage() {
  const { projectId, dataset } = useSanityConfig()
  const builder = createImageUrlBuilder({ projectId, dataset })

  /** Image URL at a given width; `aspect` (w/h) crops around the hotspot. */
  function url(image: SanityImageSource, width: number, aspect?: number): string {
    let b = builder.image(image).width(Math.round(width)).auto('format').quality(80)
    if (aspect) b = b.height(Math.round(width / aspect)).fit('crop')
    else b = b.fit('max')
    return b.url()
  }

  return { url }
}
