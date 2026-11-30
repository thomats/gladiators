import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {BlockquoteIcon} from '@sanity/icons/Blockquote'

/** Swiss German: always "ss", never "ß" (also in slugs). */
function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

export const newsPost = defineType({
  name: 'newsPost',
  title: 'News-Artikel',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'Schlagzeile des Artikels. Kurz und konkret.',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'URL-Pfad',
      type: 'slug',
      description: 'Wird aus dem Titel erzeugt ("Generieren" klicken). Nach dem Veröffentlichen nicht mehr ändern.',
      options: {source: 'title', maxLength: 96, slugify},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Veröffentlicht am',
      type: 'datetime',
      description: 'Bestimmt die Reihenfolge in der News-Liste.',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategorie',
      type: 'string',
      description: 'Zu welchem Team bzw. Bereich gehört der Artikel?',
      options: {
        list: [
          {title: 'NLA', value: 'nla'},
          {title: 'U19', value: 'u19'},
          {title: 'U16', value: 'u16'},
          {title: 'Flag', value: 'flag'},
          {title: 'Verein', value: 'verein'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lead',
      title: 'Lead',
      type: 'text',
      rows: 3,
      description: 'Ein bis zwei Sätze, die in der News-Übersicht angezeigt werden (max. 200 Zeichen).',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'coverImage',
      title: 'Titelbild',
      type: 'image',
      description: 'Nur Bilder verwenden, für die der Verein die Rechte hat.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternativtext',
          type: 'string',
          description: 'Beschreibt das Bild für Screenreader, z. B. "Quarterback wirft einen Pass im Rankhof".',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'credit',
          title: 'Fotograf/in',
          type: 'string',
          description: 'Wird als "Foto: …" angezeigt.',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Zwischentitel', value: 'h2'},
          ],
          lists: [
            {title: 'Aufzählung', value: 'bullet'},
            {title: 'Nummeriert', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Fett', value: 'strong'},
              {title: 'Kursiv', value: 'em'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) =>
                      rule.required().uri({scheme: ['http', 'https', 'mailto']}),
                  }),
                ],
              }),
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          title: 'Bild',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternativtext',
              type: 'string',
              description: 'Beschreibt das Bild für Screenreader.',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'caption', title: 'Bildlegende', type: 'string'}),
            defineField({
              name: 'credit',
              title: 'Fotograf/in',
              type: 'string',
              description: 'Wird als "Foto: …" angezeigt.',
            }),
          ],
        }),
        defineArrayMember({
          name: 'quote',
          title: 'Zitat',
          type: 'object',
          icon: BlockquoteIcon,
          fields: [
            defineField({
              name: 'text',
              title: 'Zitat',
              type: 'text',
              rows: 3,
              description: 'Nur echte, freigegebene Zitate.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'attribution',
              title: 'Von',
              type: 'string',
              description: 'Name und Rolle, z. B. "Max Muster, Head Coach".',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {title: 'text', subtitle: 'attribution'},
          },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Neueste zuerst',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', publishedAt: 'publishedAt', media: 'coverImage'},
    prepare({title, publishedAt, media}) {
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString('de-CH', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })
        : 'Kein Datum'
      return {title, subtitle: date, media}
    },
  },
})
