import type {StructureResolver} from 'sanity/structure'
import type {InitialValueResolverContext, Template} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {UserIcon} from '@sanity/icons/User'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {HeartIcon} from '@sanity/icons/Heart'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {SPONSOR_TIERS} from './schemaTypes/sponsor'
import {PARTNER_PAGE_ID} from './schemaTypes/partnerPage'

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

/** Structure list title per tier: the package name, or just "Weitere Partner". */
const listTitle = (t: (typeof SPONSOR_TIERS)[number]) => (t.value === 'weitere' ? 'Weitere Partner' : t.title)

/** "Neuer Sponsor (Gold)" etc.: presets the tier when creating from a tier list. */
export const sponsorTemplates: Template[] = SPONSOR_TIERS.map((t) => ({
  id: `sponsor-${t.value}`,
  title: t.value === 'weitere' ? 'Neuer Eintrag (Weitere Partner)' : `Neuer Sponsor (${t.short})`,
  schemaType: 'sponsor',
  value: {tier: t.value, showOnWebsite: false},
}))

/** Types that only exist once and are opened from the structure, never created via "+". */
export const SINGLETON_TYPES = new Set(['partnerPage'])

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
      S.listItem()
        .title('Partner')
        .icon(HeartIcon)
        .child(
          S.list()
            .title('Partner')
            .items([
              S.listItem()
                .id(PARTNER_PAGE_ID)
                .title('Partner-Seite')
                .icon(DocumentTextIcon)
                .child(S.document().schemaType('partnerPage').documentId(PARTNER_PAGE_ID).title('Partner-Seite')),
              S.listItem()
                .id('sponsors')
                .title('Sponsoren')
                .icon(HeartIcon)
                .child(
                  S.list()
                    .title('Sponsoren')
                    .items([
                      ...SPONSOR_TIERS.map((t) =>
                        S.listItem()
                          .id(`sponsors-${t.value}`)
                          .title(listTitle(t))
                          .child(
                            S.documentList()
                              .id(`sponsors-${t.value}`)
                              .title(listTitle(t))
                              .schemaType('sponsor')
                              .apiVersion(API_VERSION)
                              .filter('_type == "sponsor" && tier == $tier')
                              .params({tier: t.value})
                              .defaultOrdering([
                                {field: 'order', direction: 'asc'},
                                {field: 'name', direction: 'asc'},
                              ])
                              .initialValueTemplates([S.initialValueTemplateItem(`sponsor-${t.value}`)]),
                          ),
                      ),
                      S.divider(),
                      S.documentTypeListItem('sponsor').title('Alle Sponsoren'),
                    ]),
                ),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('season').title('Saisons').icon(CalendarIcon),
    ])
