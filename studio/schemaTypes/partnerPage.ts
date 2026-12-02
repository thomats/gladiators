import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

/** Singleton: the one document with this id (see structure.ts). */
export const PARTNER_PAGE_ID = 'partnerPage'

export const partnerPage = defineType({
  name: 'partnerPage',
  title: 'Partner-Seite',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'intro',
      title: 'Einleitung',
      type: 'text',
      rows: 2,
      description: 'Ein Satz unter dem Titel "Unsere Partner".',
    }),
    defineField({
      name: 'becomePartnerText',
      title: 'Text "Partner werden"',
      type: 'text',
      rows: 3,
      description: 'Einleitung im Abschnitt "Partner werden", über den Vorteilen.',
    }),
    defineField({
      name: 'benefits',
      title: 'Vorteile',
      type: 'array',
      description: 'Höchstens 6. Die Reihenfolge hier ist die Reihenfolge auf der Website (zum Verschieben ziehen).',
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          name: 'benefit',
          title: 'Vorteil',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Titel',
              type: 'string',
              description: 'Kurz, z. B. "Lokal sichtbar".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'string',
              description: 'Ein Satz, der den Vorteil erklärt.',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),
    defineField({
      name: 'photo',
      title: 'Spieltag-Foto',
      type: 'image',
      description:
        'Neben "Partner werden" (Hochformat 4:5 auf dem Computer, 3:2 auf dem Handy). Mindestens 1200 px breit, Hotspot auf das Wichtigste setzen. Ohne Foto wird der Bereich ohne Bild angezeigt.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternativtext',
          type: 'string',
          description: 'Beschreibt das Bild für Screenreader, z. B. "Fans auf der Tribüne im Rankhof".',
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
      name: 'dossier',
      title: 'Sponsoring-Dossier (PDF)',
      type: 'file',
      description: 'Optional. Ohne Datei wird der Button "Sponsoring-Dossier (PDF)" nicht angezeigt.',
      options: {accept: 'application/pdf'},
    }),
    defineField({
      name: 'contactEmail',
      title: 'Kontakt-E-Mail',
      type: 'string',
      description: 'Empfänger für den Button "Sponsoring anfragen".',
      initialValue: 'sponsors@baselgladiators.ch',
      validation: (rule) => rule.required().email(),
    }),
  ],
  preview: {prepare: () => ({title: 'Partner-Seite'})},
})
