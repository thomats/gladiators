import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {playerTemplates, SINGLETON_TYPES, sponsorTemplates, structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Basel Gladiators',

  projectId: 'wvy10b9n',
  // Local testing against the seed data: SANITY_STUDIO_DATASET=development npm run dev
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    // "Neuer Spieler NLA/U19/U16" presets team and isMinor; "Neuer Sponsor (Gold)" presets the tier.
    // Singletons get no template, so they can't be created a second time.
    templates: (prev) => [
      ...prev.filter((t) => !SINGLETON_TYPES.has(t.schemaType)),
      ...playerTemplates,
      ...sponsorTemplates,
    ],
  },

  document: {
    // Seasons are only created from their own list, not from the global "+" menu.
    newDocumentOptions: (prev, {creationContext}) =>
      creationContext.type === 'global' ? prev.filter((t) => t.templateId !== 'season') : prev,
    // Singletons (Partner-Seite) can be edited and published, but not deleted, duplicated or unpublished.
    actions: (prev, {schemaType}) =>
      SINGLETON_TYPES.has(schemaType)
        ? prev.filter(({action}) => action && !['delete', 'duplicate', 'unpublish'].includes(action))
        : prev,
  },
})
