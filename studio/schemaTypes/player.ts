import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

/**
 * Positions in display order (also the sort order on the website).
 * The unit (Offense / Defense / Special Teams) is derived from the position, never entered.
 * Keep in sync with web/app/utils/roster.ts.
 */
export const POSITIONS = [
  {value: 'QB', title: 'QB – Quarterback'},
  {value: 'RB', title: 'RB – Running Back'},
  {value: 'FB', title: 'FB – Fullback'},
  {value: 'WR', title: 'WR – Wide Receiver'},
  {value: 'TE', title: 'TE – Tight End'},
  {value: 'OL', title: 'OL – Offensive Line'},
  {value: 'DL', title: 'DL – Defensive Line'},
  {value: 'LB', title: 'LB – Linebacker'},
  {value: 'CB', title: 'CB – Cornerback'},
  {value: 'S', title: 'S – Safety'},
  {value: 'K', title: 'K – Kicker'},
  {value: 'P', title: 'P – Punter'},
  {value: 'LS', title: 'LS – Long Snapper'},
] as const

interface PlayerFields {
  isMinor?: boolean
  consentPhotoAndName?: boolean
  team?: {_ref?: string}
  number?: number
}

/** Minor without written parental consent: only first name + initial, no photo, ever. */
const isRestricted = (doc: PlayerFields | undefined) =>
  Boolean(doc?.isMinor) && !doc?.consentPhotoAndName

const RESTRICTED_ERROR =
  'Minderjährig ohne Einwilligung: Dieses Feld muss leer sein. Bitte löschen (der Datensatz ist öffentlich).'

export const player = defineType({
  name: 'player',
  title: 'Spieler',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'general', title: 'Allgemein', default: true},
    {name: 'photo', title: 'Foto'},
    {name: 'privacy', title: 'Datenschutz'},
  ],
  fields: [
    defineField({
      name: 'firstName',
      title: 'Vorname',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastName',
      title: 'Nachname',
      type: 'string',
      group: 'general',
      description:
        'Bei Minderjährigen ohne schriftliche Einwilligung der Eltern nicht ausfüllen: Das Feld verschwindet dann, es wird nur die Initiale gezeigt.',
      // Stays visible while it still holds a value, so the editor can see and delete it.
      hidden: ({document, value}) => isRestricted(document as PlayerFields) && !value,
      validation: (rule) =>
        rule.custom((value, context) =>
          value && isRestricted(context.document as PlayerFields) ? RESTRICTED_ERROR : true,
        ),
    }),
    defineField({
      name: 'lastInitial',
      title: 'Initiale Nachname',
      type: 'string',
      group: 'general',
      description: 'Nur der erste Buchstabe des Nachnamens, z. B. "M". Wird als "M." angezeigt.',
      hidden: ({document}) => !isRestricted(document as PlayerFields),
      validation: (rule) =>
        rule.custom((value, context) => {
          if (!isRestricted(context.document as PlayerFields)) return true
          if (!value) return 'Bitte die Initiale des Nachnamens angeben.'
          return /^\p{L}$/u.test(value) ? true : 'Genau ein Buchstabe, ohne Punkt.'
        }),
    }),
    defineField({
      name: 'number',
      title: 'Rückennummer',
      type: 'number',
      group: 'general',
      description: '0 bis 99.',
      validation: (rule) => [
        rule.integer().min(0).max(99),
        rule
          .custom(async (value, context) => {
            const doc = context.document as (PlayerFields & {_id?: string}) | undefined
            if (value === undefined || !doc?.team?._ref || !doc._id) return true
            const id = doc._id.replace(/^drafts\./, '')
            // Published players only (no "drafts." ids), excluding this player.
            const taken = await context
              .getClient({apiVersion: '2026-11-30'})
              .fetch<number>(
                `count(*[_type == "player" && team._ref == $team && number == $number
                  && !(_id in path("drafts.**")) && _id != $id])`,
                {team: doc.team._ref, number: value, id},
              )
            return taken > 0 ? `Die Nummer ${value} hat bereits ein anderer Spieler in diesem Team.` : true
          })
          .warning(),
      ],
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'string',
      group: 'general',
      description:
        'Offense: QB (Quarterback, Spielmacher), RB (Running Back, Läufer), FB (Fullback, Blocker im Backfield), WR (Wide Receiver, Passempfänger), TE (Tight End, Blocker und Passempfänger), OL (Offensive Line, Blocker). ' +
        'Defense: DL (Defensive Line), LB (Linebacker), CB (Cornerback, deckt Receiver), S (Safety, hinterste Reihe). ' +
        'Special Teams: K (Kicker), P (Punter), LS (Long Snapper). Die Gruppe auf der Website ergibt sich aus der Position.',
      options: {list: POSITIONS.map((p) => ({...p}))},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'team',
      title: 'Team',
      type: 'reference',
      to: [{type: 'team'}],
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Porträt',
      type: 'image',
      group: 'photo',
      description:
        'Hochformat 4:5, mindestens 800 × 1000 px, ruhiger Hintergrund. Den Hotspot auf das Gesicht setzen. ' +
        'Bei Minderjährigen ohne schriftliche Einwilligung kein Foto hochladen.',
      options: {hotspot: true},
      hidden: ({document, value}) => isRestricted(document as PlayerFields) && !value,
      validation: (rule) =>
        rule.custom((value, context) =>
          value && isRestricted(context.document as PlayerFields) ? RESTRICTED_ERROR : true,
        ),
    }),
    defineField({
      name: 'isMinor',
      title: 'Minderjährig (unter 18)',
      type: 'boolean',
      group: 'privacy',
      description:
        'Zu Beginn jeder Saison überprüfen. Achtung: Alle Daten in Sanity sind öffentlich abrufbar, auch wenn sie auf der Website nicht erscheinen.',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'consentPhotoAndName',
      title: 'Einwilligung für Foto und vollen Namen',
      type: 'boolean',
      group: 'privacy',
      description: 'Nur ankreuzen, wenn die schriftliche Einwilligung der Eltern vorliegt.',
      initialValue: false,
      hidden: ({document}) => !(document as PlayerFields | undefined)?.isMinor,
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Auf der Website anzeigen',
      type: 'boolean',
      group: 'privacy',
      description:
        'Nur Spieler mit Häkchen erscheinen im Kader. Bei Minderjährigen erst ankreuzen, wenn die Daten geprüft sind.',
      initialValue: true,
    }),
  ],
  orderings: [{title: 'Rückennummer', name: 'numberAsc', by: [{field: 'number', direction: 'asc'}]}],
  preview: {
    select: {
      number: 'number',
      firstName: 'firstName',
      lastName: 'lastName',
      lastInitial: 'lastInitial',
      position: 'position',
      team: 'team.shortName',
      show: 'showOnWebsite',
      media: 'photo',
    },
    prepare({number, firstName, lastName, lastInitial, position, team, show, media}) {
      const initial = (lastName?.[0] ?? lastInitial ?? '').toUpperCase()
      const num = typeof number === 'number' ? `#${String(number).padStart(2, '0')} ` : ''
      const name = [firstName, initial && `${initial}.`].filter(Boolean).join(' ')
      return {
        title: `${num}${name}${position ? ` · ${position}` : ''}`,
        subtitle: [team, show === false && 'nicht auf der Website'].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
