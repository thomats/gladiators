import { NEWS_COUNT_QUERY } from '~/queries/news'
import type { NEWS_COUNT_QUERY_RESULT } from '~/types/sanity.types'

/**
 * Number of published news posts (resolved at build time and stored in each page's payload).
 * Must be awaited: useSanityQuery only fills `data` once its promise resolves, and an
 * un-awaited value would differ between server HTML and hydration (hydration mismatch).
 */
export async function useNewsCount() {
  const { data } = await useSanityQuery<NEWS_COUNT_QUERY_RESULT>(NEWS_COUNT_QUERY, undefined, { key: 'news-count' })
  return computed(() => data.value ?? 0)
}
