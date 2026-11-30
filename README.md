# Gladiators beider Basel – Website

Website of the AFC Gladiators beider Basel (American Football, NLA). See `CLAUDE.md` for the project brief.

## Links

| What | URL |
|---|---|
| Sanity Studio (content editing) | https://gladiators.sanity.studio |
| Sanity project | `wvy10b9n`, dataset `production` · [Manage](https://www.sanity.io/manage/project/wvy10b9n) |
| Repository | https://github.com/thomats/gladiators |

Editors log in to the Studio with their Sanity account (invite them in Manage → Members).

## Layout

```
studio/   standalone Sanity Studio (deployed to sanity.studio)
web/      Nuxt app, statically generated
```

## Local development

```bash
# Website
cd web
cp .env.example .env
npm install
npm run dev          # http://localhost:3000
npm run generate     # static build in .output/public

# Studio
cd studio
npm install
npm run dev          # http://localhost:3333
npm run typegen      # after schema or query changes: regenerates web/app/types/sanity.types.ts
npx sanity deploy    # publish the Studio to https://gladiators.sanity.studio
```

## Environment variables (`web/.env`)

| Name | Value |
|---|---|
| `NUXT_PUBLIC_SANITY_PROJECT_ID` | `wvy10b9n` |
| `NUXT_PUBLIC_SANITY_DATASET` | `production` |

No tokens are needed: the dataset is public and the site only reads published content. Never commit `.env` files.
