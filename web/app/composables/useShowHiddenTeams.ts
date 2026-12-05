/**
 * True only on the local dev server with NUXT_PUBLIC_SHOW_HIDDEN_TEAMS=true: hidden teams
 * (showOnWebsite off) then get a page and a nav link, so they can be previewed before going live.
 * `import.meta.dev` is false in every build, so `nuxt generate` never includes hidden teams.
 */
export function useShowHiddenTeams(): boolean {
  return import.meta.dev && String(useRuntimeConfig().public.showHiddenTeams) === 'true'
}
