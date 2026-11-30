import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'wvy10b9n',
    dataset: 'production',
  },
  deployment: {
    appId: 'c4vf8v2attidp6jyeipmasgn',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  typegen: {
    enabled: true,
    path: '../web/app/**/*.{ts,vue}',
    schema: 'schema.json',
    generates: '../web/app/types/sanity.types.ts',
  },
})
