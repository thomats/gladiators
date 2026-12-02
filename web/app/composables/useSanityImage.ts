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

  /**
   * Logo URL: never cropped. SVGs are served as they are (sharp at any size); raster logos are
   * scaled down only (fit=max) in a format that keeps transparency (WebP/AVIF, else the original PNG).
   */
  function logoUrl(image: SanityImageSource, width: number): string {
    if (isSvg(image)) return builder.image(image).url()
    return builder.image(image).width(Math.round(width)).fit('max').auto('format').url()
  }

  return { url, logoUrl }
}

/** Asset ids end in the file extension: image-<hash>-<w>x<h>-svg */
export function isSvg(image: SanityImageSource): boolean {
  return /-svg$/.test(image.asset?._ref ?? '')
}
