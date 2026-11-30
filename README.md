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

## News

News comes from published `newsPost` documents in Sanity and is fetched **at build time**:

- No published posts: the News section, the News nav item and `/news` are left out of the build.
- At least one post: all of them appear, and `/news` plus every article (`/news/<slug>`) are prerendered.

A newly published post only appears after the next build (`npm run generate`). Drafts are never shown.
If Sanity can't be reached, the build fails instead of quietly publishing a site without news.

Testing without touching the real dataset: set `NUXT_PUBLIC_SANITY_QUERY_ENDPOINT` to a local server that
answers `POST {query, params}` with `{result}`; all build-time queries then go there instead of Sanity.
