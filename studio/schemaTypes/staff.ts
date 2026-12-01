import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const staff = defineType({
  name: 'staff',
  title: 'Staff',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Vor- und Nachname, z. B. "Max Muster".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Funktion',
      type: 'string',
      description: 'z. B. "Head Coach", "Offensive Coordinator", "Teammanager".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'team',
      title: 'Team',
      type: 'reference',
      to: [{type: 'team'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Porträt',
      type: 'image',
      description: 'Optional. Hochformat 4:5, mindestens 800 × 1000 px. Den Hotspot auf das Gesicht setzen.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'order',
      title: 'Reihenfolge',
      type: 'number',
      description: 'Kleinste Zahl zuerst, z. B. Head Coach = 1. Bei gleicher Zahl wird nach Name sortiert.',
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Auf der Website anzeigen',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [{title: 'Reihenfolge', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', role: 'role', team: 'team.shortName', show: 'showOnWebsite', media: 'photo'},
    prepare: ({title, role, team, show, media}) => ({
      title,
      subtitle: [role, team, show === false && 'nicht auf der Website'].filter(Boolean).join(' · '),
      media,
    }),
  },
})
