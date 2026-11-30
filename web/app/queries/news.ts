import { defineQuery } from 'groq'

export const NEWS_LIST_QUERY = defineQuery(`
  *[_type == "newsPost" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    category,
    lead
  }
`)

export const NEWS_POST_QUERY = defineQuery(`
  *[_type == "newsPost" && slug.current == $slug][0] {
    _id,
    title,
    publishedAt,
    category,
    lead,
    coverImage,
    body
  }
`)
