import { TEAMS_QUERY } from '~/queries/teams'
import type { TEAMS_QUERY_RESULT } from '~/types/sanity.types'

/**
 * Teams that have a page (published, showOnWebsite), in switcher order.
 * Resolved at build time; must be awaited (see useNewsCount).
 */
export async function useTeams() {
  const { data } = await useSanityQuery<TEAMS_QUERY_RESULT>(
    TEAMS_QUERY,
    { showHiddenTeams: useShowHiddenTeams() },
    { key: 'teams' },
  )
  return computed(() => data.value ?? [])
}
