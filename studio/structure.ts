import type {StructureResolver} from 'sanity/structure'
import type {InitialValueResolverContext, Template} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {UserIcon} from '@sanity/icons/User'
import {CalendarIcon} from '@sanity/icons/Calendar'

/**
 * Teams with their own player list and "new player" template.
 * `slug` must match the team document's slug; `minors` presets isMinor for youth teams.
 */
const ROSTER_TEAMS = [
  {slug: 'nla', label: 'NLA', minors: false},
  {slug: 'u19', label: 'U19', minors: true},
  {slug: 'u16', label: 'U16', minors: true},
] as const

const API_VERSION = '2026-11-30'

/** "Neuer Spieler NLA" etc.: presets the team (and isMinor for youth teams). */
export const playerTemplates: Template[] = ROSTER_TEAMS.map((t) => ({
  id: `player-${t.slug}`,
  title: `Neuer Spieler ${t.label}`,
  schemaType: 'player',
  value: async (_params: unknown, context: InitialValueResolverContext) => {
    const teamId = await context
      .getClient({apiVersion: API_VERSION})
      .fetch<string | null>(`*[_type == "team" && slug.current == $slug][0]._id`, {slug: t.slug})
    return {
      ...(teamId ? {team: {_type: 'reference', _ref: teamId.replace(/^drafts\./, '')}} : {}),
      isMinor: t.minors,
      consentPhotoAndName: false,
      // Minors only go online once someone has checked their data.
      showOnWebsite: !t.minors,
    }
  },
}))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Inhalte')
    .items([
      S.documentTypeListItem('newsPost').title('News'),
      S.divider(),
      S.listItem()
        .title('Teams & Kader')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('Teams & Kader')
            .items([
              S.documentTypeListItem('team').title('Teams'),
              ...ROSTER_TEAMS.map((t) =>
                S.listItem()
                  .id(`players-${t.slug}`)
                  .title(`Spieler ${t.label}`)
                  .icon(UserIcon)
                  .child(
                    S.documentList()
                      .id(`players-${t.slug}`)
                      .title(`Spieler ${t.label}`)
                      .schemaType('player')
                      .apiVersion(API_VERSION)
                      .filter('_type == "player" && team->slug.current == $slug')
                      .params({slug: t.slug})
                      .defaultOrdering([{field: 'number', direction: 'asc'}])
                      .initialValueTemplates([S.initialValueTemplateItem(`player-${t.slug}`)]),
                  ),
              ),
              S.documentTypeListItem('staff').title('Staff'),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('season').title('Saisons').icon(CalendarIcon),
    ])
