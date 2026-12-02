import {defineField, defineType} from 'sanity'
import {HeartIcon} from '@sanity/icons/Heart'

/**
 * Tiers = packages in the sponsoring dossier 2027 (Franchise, All-Pro, Starter, Rookie).
 * The value is what the website groups by; the title helps editors match the contract.
 * "weitere" is not a package: public funding bodies and institutional partners (J+S, cantonal
 * sports funds, associations). Their logo is optional because some only want their name listed.
 */
export const SPONSOR_TIERS = [
  {value: 'hauptsponsor', title: 'Hauptsponsor (Franchise)', short: 'Hauptsponsor'},
  {value: 'gold', title: 'Gold-Partner (All-Pro)', short: 'Gold'},
  {value: 'silber', title: 'Silber-Partner (Starter)', short: 'Silber'},
  {value: 'bronze', title: 'Bronze-Partner (Rookie)', short: 'Bronze'},
  {value: 'weitere', title: 'Weitere Partner (Förderstellen, Verbände)', short: 'Weitere'},
] as const

export type SponsorTier = (typeof SPONSOR_TIERS)[number]['value']

export const sponsor = defineType({
  name: 'sponsor',
  title: 'Sponsor',
  type: 'document',
  icon: HeartIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Name des Partners. Wird auch als Alternativtext für das Logo verwendet.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tier',
      title: 'Stufe',
      type: 'string',
      description: 'Paket laut Vertrag: Franchise = Hauptsponsor, All-Pro = Gold, Starter = Silber, Rookie = Bronze. Förderstellen und Verbände (z. B. J+S, Sportfonds) ohne Paket: Weitere Partner.',
      options: {list: SPONSOR_TIERS.map(({value, title}) => ({value, title})), layout: 'radio'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      description:
        'Am besten SVG, sonst PNG mit transparentem Hintergrund, mind. 600 px breit. Bei «Weitere Partner» freiwillig: ohne Logo wird der Name angezeigt.',
      options: {accept: 'image/svg+xml,image/png'},
      validation: (rule) =>
        rule.custom((logo, {document}) =>
          document?.tier === 'weitere' || logo ? true : 'Bitte ein Logo hochladen (nur bei «Weitere Partner» freiwillig).',
        ),
    }),
    defineField({
      name: 'url',
      title: 'Website',
      type: 'url',
      description: 'Adresse der Website des Partners, z. B. https://www.beispiel.ch. Das Logo verlinkt dorthin.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'description',
      title: 'Beschreibung',
      type: 'text',
      rows: 3,
      description: 'Ein bis zwei Sätze zum Partner und zur Zusammenarbeit (max. 200 Zeichen). Nur beim Hauptsponsor sichtbar.',
      hidden: ({document}) => document?.tier !== 'hauptsponsor',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'order',
      title: 'Reihenfolge',
      type: 'number',
      description: 'Position innerhalb der Stufe (kleinste Zahl zuerst). Ohne Zahl: alphabetisch nach Name.',
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Auf der Website anzeigen',
      type: 'boolean',
      description: 'Erst ankreuzen, wenn der Partner die Verwendung seines Logos erlaubt hat.',
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: 'Reihenfolge',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'name', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {name: 'name', tier: 'tier', show: 'showOnWebsite', media: 'logo'},
    prepare: ({name, tier, show, media}) => ({
      title: [name, SPONSOR_TIERS.find((t) => t.value === tier)?.short].filter(Boolean).join(' · '),
      subtitle: show === true ? undefined : 'nicht auf der Website',
      media,
    }),
  },
})
