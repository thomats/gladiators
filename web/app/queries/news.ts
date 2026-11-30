import { defineQuery } from 'groq'

/**
 * A post counts as "published" when it is published in Sanity and has a slug.
 * No token is used, so only published documents are ever returned (never drafts).
 */
const PUBLISHED = `_type == "newsPost" && defined(slug.current)`

const TEASER = `{
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  category,
  lead,
  coverImage { asset, hotspot, crop, alt }
}`

/** Used by the header nav and to decide whether News is shown at all. */
export const NEWS_COUNT_QUERY = defineQuery(`count(*[${PUBLISHED}])`)

/** Landing page: newest three. */
export const NEWS_LATEST_QUERY = defineQuery(
  `*[${PUBLISHED}] | order(publishedAt desc)[0...3] ${TEASER}`,
)

/** /news: every published post (filtering and "load more" happen client-side). */
export const NEWS_LIST_QUERY = defineQuery(`*[${PUBLISHED}] | order(publishedAt desc) ${TEASER}`)

/** /news/[slug]: the article plus the three newest other posts. */
export const NEWS_POST_QUERY = defineQuery(`
  *[${PUBLISHED} && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    category,
    lead,
    coverImage { asset, hotspot, crop, alt, credit },
    body,
    "more": *[${PUBLISHED} && slug.current != ^.slug.current] | order(publishedAt desc)[0...3] ${TEASER}
  }
`)

/** Build time only (nuxt.config prerender hook): every slug to prerender. */
export const NEWS_SLUGS_QUERY = defineQuery(`*[${PUBLISHED}].slug.current`)
