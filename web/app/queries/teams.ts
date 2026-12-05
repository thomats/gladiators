import { defineQuery } from 'groq'

/**
 * Only published documents are ever returned (no token, perspective "published").
 * Teams, players and staff additionally need showOnWebsite == true.
 * $showHiddenTeams: only ever true on the local dev server (see useShowHiddenTeams); it lets
 * hidden teams be previewed. Hidden players and staff stay hidden even then.
 */
const TEAM_PUBLIC = `_type == "team" && showOnWebsite == true && defined(slug.current)`
const TEAM = `_type == "team" && (showOnWebsite == true || $showHiddenTeams == true) && defined(slug.current)`

/** Header nav, team switcher and prerendering: every team that gets a page. */
export const TEAMS_QUERY = defineQuery(`
  *[${TEAM}] | order(order asc, name asc) {
    _id,
    name,
    shortName,
    "slug": slug.current
  }
`)

/** Build time only (nuxt.config prerender hook). */
export const TEAM_SLUGS_QUERY = defineQuery(`*[${TEAM_PUBLIC}] | order(order asc, name asc).slug.current`)

/**
 * /teams/[team]. Minors without consent: last name and photo are never returned, even if
 * they were somehow stored (the Studio refuses to publish that, this is belt and braces).
 */
export const TEAM_PAGE_QUERY = defineQuery(`
  *[${TEAM} && slug.current == $slug][0] {
    _id,
    name,
    shortName,
    league,
    description,
    "season": season->{ year, label },
    teamPhoto { asset, hotspot, crop, alt, credit },
    "players": *[_type == "player" && showOnWebsite == true && team._ref == ^._id] {
      _id,
      firstName,
      "lastName": select(isMinor == true && consentPhotoAndName != true => null, lastName),
      "lastInitial": select(isMinor == true && consentPhotoAndName != true => lastInitial, null),
      number,
      position,
      "photo": select(isMinor == true && consentPhotoAndName != true => null, photo { asset, hotspot, crop })
    },
    "staff": *[_type == "staff" && showOnWebsite == true && team._ref == ^._id] | order(order asc, name asc) {
      _id,
      name,
      role,
      photo { asset, hotspot, crop }
    }
  }
`)
