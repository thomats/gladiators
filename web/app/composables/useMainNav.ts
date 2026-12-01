import { site, ui } from '~~/content/site'

export interface NavLink {
  href: string
  label: string
}

/**
 * Main navigation links, shared by the header and the footer.
 * Only links to sections/pages that actually exist (no broken links).
 */
export async function useMainNav() {
  const newsCount = await useNewsCount()
  return computed<NavLink[]>(() =>
    [
      newsCount.value > 0 && { href: '/news', label: ui.nav.news },
      { href: '/#tabelle', label: ui.nav.standings },
      site.partners.length > 0 && { href: '/#partner', label: ui.nav.partners },
      { href: '/kontakt', label: ui.nav.contact },
    ].filter((l): l is NavLink => Boolean(l)),
  )
}
