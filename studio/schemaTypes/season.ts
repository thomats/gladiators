import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const season = defineType({
  name: 'season',
  title: 'Saison',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'year',
      title: 'Jahr',
      type: 'number',
      description: 'Jahr der Saison, z. B. 2027.',
      validation: (rule) => rule.required().integer().min(2000).max(2100),
    }),
    defineField({
      name: 'label',
      title: 'Bezeichnung',
      type: 'string',
      description: 'Wie die Saison auf der Website heisst, z. B. "2027". Leer lassen, um das Jahr zu verwenden.',
    }),
  ],
  orderings: [{title: 'Neueste zuerst', name: 'yearDesc', by: [{field: 'year', direction: 'desc'}]}],
  preview: {
    select: {year: 'year', label: 'label'},
    prepare: ({year, label}) => ({title: label || String(year ?? 'Neue Saison')}),
  },
})
