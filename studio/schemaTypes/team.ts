import {defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'

export const team = defineType({
  name: 'team',
  title: 'Team',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Voller Teamname als Seitentitel, z. B. "Herren NLA" oder "Junioren U19".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL-Pfad',
      type: 'slug',
      description:
        'Teil der Adresse, z. B. "nla" für /teams/nla. Wird aus dem Kurznamen erzeugt. Nach dem Veröffentlichen nicht mehr ändern.',
      options: {source: 'shortName', maxLength: 32},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortName',
      title: 'Kurzname',
      type: 'string',
      description: 'Beschriftung im Team-Umschalter, z. B. "NLA", "U19", "U16".',
      validation: (rule) => rule.required().max(12),
    }),
    defineField({
      name: 'league',
      title: 'Liga',
      type: 'string',
      description: 'Wird über dem Teamnamen angezeigt, z. B. "Nationalliga A".',
    }),
    defineField({
      name: 'season',
      title: 'Saison',
      type: 'reference',
      to: [{type: 'season'}],
      description: 'Aktuelle Saison des Kaders, erscheint als "Saison 2027".',
    }),
    defineField({
      name: 'description',
      title: 'Einleitung',
      type: 'text',
      rows: 3,
      description: 'Ein Satz über das Team, erscheint unter dem Teamnamen (max. 200 Zeichen).',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'teamPhoto',
      title: 'Teamfoto',
      type: 'image',
      description: 'Querformat (16:9), mindestens 1600 px breit. Nur Bilder, für die der Verein die Rechte hat.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternativtext',
          type: 'string',
          description: 'Beschreibt das Bild für Screenreader, z. B. "Die Herren NLA beim Teamfoto im Rankhof".',
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as {asset?: unknown} | undefined
              return parent?.asset && !alt ? 'Bitte einen Alternativtext angeben.' : true
            }),
        }),
        defineField({
          name: 'credit',
          title: 'Fotograf/in',
          type: 'string',
          description: 'Wird als "Foto: …" angezeigt.',
        }),
      ],
    }),
    defineField({
      name: 'order',
      title: 'Reihenfolge',
      type: 'number',
      description: 'Position im Team-Umschalter (kleinste Zahl zuerst), z. B. NLA = 1, U19 = 2, U16 = 3.',
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Auf der Website anzeigen',
      type: 'boolean',
      description: 'Ausschalten, um die Teamseite (samt Kader) von der Website zu nehmen.',
      initialValue: true,
    }),
  ],
  orderings: [{title: 'Reihenfolge', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', league: 'league', show: 'showOnWebsite', media: 'teamPhoto'},
    prepare: ({title, league, show, media}) => ({
      title,
      subtitle: [league, show === false && 'nicht auf der Website'].filter(Boolean).join(' · '),
      media,
    }),
  },
})
