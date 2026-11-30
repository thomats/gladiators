# Sanity: setup and integration

Two parts:
- **Part A** is for **Claude Code**: everything that is code.
- **Part B** is for **the human admin**: accounts, settings and clicks only a person can do. It's written as a checklist to work through once.

Recommended order: ship the landing page first with content in `content/site.ts` (Phase 1), then switch to Sanity (Phase 2). Claude Code can write the Sanity code right away, but the site shouldn't wait for it.

Plan facts checked on 30.11.2026 (Sanity changes plans; recheck at sanity.io/pricing): the **Free plan** has up to 20 user seats, 2 permission roles, 2 datasets (**public only**) and unlimited free Viewers. Growth is $15 per seat per month.

---

## Part A: for Claude Code

### A1. Studio (`studio/`, standalone)
- Layout (already created with Sanity's CLI and `create-nuxt`, minimal template, npm):
  ```
  gladiators/          # repo root, one git repo; start Claude Code here
  ├── studio/          # standalone Sanity Studio (project wvy10b9n, dataset production)
  └── web/             # Nuxt app
  ```
- The Studio is never embedded in the Nuxt app. `web/` only talks to Sanity through `@nuxtjs/sanity`.
- Git: one repo at `gladiators/`. Remove any nested `.git` in `studio/` or `web/`. One `.gitignore` per app (node_modules, .env, .output, dist).
- First run Sanity's own setup prompt (skill `sanity-best-practices`, reference `getting-started`); then apply this file on top.
- `projectId` and `dataset` come from env vars (`SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`); no secrets in the repo.
- Studio UI language German (`@sanity/locale-de-de`).
- **Desk structure** (structure tool), in this order, with German titles:
  1. **Website-Einstellungen**: `siteSettings` singleton (can't be created twice or deleted)
  2. **News**: `newsPost`, newest first
  3. **Spiele**: `game`, grouped by season
  4. **Teams**: `team`
  5. **Spieler & Staff**: `player`, `staff`
  6. **Liga-Teams**: `club` (opponents)
  7. **Partner**: `sponsor`
  8. **Saisons**: `season`
- Hide document types editors don't need from the "Create new" menu (e.g. `season`, `club` only via their list).

### A2. Schemas
Use the content model in `CLAUDE.md`, with these additions from the design:

| Type | Changes vs. CLAUDE.md |
|---|---|
| `newsPost` | add `category`: `'nla' \| 'u19' \| 'u16' \| 'flag' \| 'verein'` (drives filter chips); `lead` (= excerpt, max ~200 chars, shown on teasers); `coverImage` with required `alt` and optional `credit` ("Foto: …"); body = portable text with h2, link, image (+alt, caption, credit) and a `quote` block (`text`, `attribution`) |
| `club` (new) | `name`, `shortName`, `logo` (+ `logoPermission: boolean`). Used by `game.opponent` (reference instead of a string) and by the standings table. Seed with the 8 NLA teams: Bern Grizzlies, Calanda Broncos, Winterthur Warriors, Basel Gladiators, Geneva Seahawks, St. Gallen Bears, Thun Tigers, Langenthal Invaders |
| `game` | `opponent → club`; keep everything else |
| `siteSettings` | `heroImage` (+alt), `heroClaim`, `heroText`, `ticketShopUrl`, `contactEmail`, `socialLinks[]`, `trainingInfo` (object: `seasonLabel` e.g. "Winter", `validUntil` date, `sessions[]` {days, start, end}, `locationName`, `mapUrl`, `note`), `nextHomeGameOverride → game`, `offSeasonMessage` (text shown in the Tickets section when no home game is scheduled) |
| `sponsor` | add `showOnWebsite` (permission to display) |

Rules for every schema:
- German `title` and `description` (help text) on every field an editor sees.
- Validation: required fields, `final` game needs both scores, slugs from title (with "ss" not "ß"), image `alt` required, `lead` length limit.
- `preview` config so lists show something useful (date · title, opponent · score).
- Field groups for long forms (e.g. Player: Allgemein / Foto / Datenschutz).

### A3. Privacy (important on the Free plan)
Free plan datasets are **public**: anyone can query every document, including ones the website doesn't show. Hiding a player in the frontend (`showOnWebsite: false`) does not make their data private.
- **Do not store personal data of minors without consent in Sanity at all.** In the `player` schema, add a clear warning in the description of `isMinor` / `photo` / `lastName`.
- Every GROQ query for players/staff/sponsors must still filter `showOnWebsite == true`, so hidden people never end up in the static build.
- If full player data has to be stored, the club needs a private dataset (Growth plan). Flag this to the board.

### A4. Nuxt integration
- Install the module with `npx nuxi@latest module add sanity`; configure `projectId`, `dataset`, `apiVersion` in `nuxt.config.ts` from env vars (`NUXT_PUBLIC_SANITY_PROJECT_ID`, `NUXT_PUBLIC_SANITY_DATASET`).
- **`useCdn: false`** for builds: a webhook-triggered rebuild can otherwise fetch stale content from Sanity's CDN.
- No read token needed (public dataset). Don't ship any token to the client.
- Queries in one place (`app/queries/*.ts`, using `groq`), typed. Fetch with `useSanityQuery`.
- Types: configure Sanity TypeGen so `sanity schema extract` (in `studio/`) and `sanity typegen generate` write `web/app/types/sanity.types.ts`, picking up queries from `web/app/queries/`. One npm script `typegen` in `studio/`.
- Images: `@sanity/image-url` + `@nuxt/image` (Sanity provider) → responsive, modern formats, width/height always set, hotspot/crop respected.
- Portable text: `@portabletext/vue` with custom components for h2, image, quote, link (styled per `ArticleBody` in design-handoff.md).
- Static generation: `nuxt generate` must prerender `/news/[slug]` for every published post (fetch all slugs in a prerender hook / `nitro.prerender.routes`).
- Migration: script `scripts/migrate-site-content.ts` that imports `content/site.ts` into `siteSettings` (and news, if any) via `@sanity/client` with a write token from `.env` (gitignored; run once, then revoke the token).
- Remove `content/site.ts` once everything reads from Sanity.

### A5. Rebuild on publish
- The frontend is static; publishing in Sanity triggers a Vercel rebuild through a webhook (setup in Part B, steps 8–9).
- Optional: `sanity-plugin-vercel-deploy` in the Studio so editors have a "Website aktualisieren" button and see the deploy status.

### A6. Documentation
- `docs/editor-guide.md` in German, for volunteers: logging in, writing a news article (incl. writing tips from the article mockup), image rights and alt text, entering a game result, what "Veröffentlichen" does and how long until it's live (~1–2 min), what not to enter (minors without consent).
- Root `README.md`: layout, env vars, local dev for `web/` and `studio/`, deploy.

---

## Part B: for the human admin (one-time setup)

### 1. Create the Sanity account (~5 min)
- Go to sanity.io and sign up. **Use a club address** (e.g. `hello@baselgladiators.ch` or a shared Google account), not a personal one, so the project survives when volunteers change.
- Create an organization named "AFC Gladiators beider Basel". Projects belong to it; you can add more admins later.

### 2. Create the project
- ✅ Done: project "Basel Gladiators", ID `wvy10b9n`, dataset `production`, logged in as `socials@baselgladiators.ch`. The ID isn't secret; it goes into the env vars.

### 3. Allow the website to read content (CORS)
sanity.io/manage → your project → **API** → **CORS origins** → add:
- `http://localhost:3000` (local Nuxt dev)
- `http://localhost:3333` (local Studio)
- your Vercel URL (e.g. `https://gladiators.vercel.app`)
- the real domain (`https://www.baselgladiators.ch` or whichever is confirmed)
"Allow credentials" only for the Studio URL if you host the Studio yourself; not needed for the website.

### 4. Deploy the Studio
- Claude Code runs `cd studio && npx sanity deploy` and you choose a hostname, e.g. `gladiators` → the Studio lives at `https://gladiators.sanity.studio`. Editors only need that link and their login.

### 5. Invite editors
sanity.io/manage → project → **Members** → **Invite**.
- Up to 20 seats on Free; people with the Viewer role are free and don't use a seat.
- Free has only 2 permission roles, so you can't do fine-grained rules like "Juniors coaches can only edit Juniors news". Check which two roles the invite dialog offers; editors need a role that can publish.
- Keep a short list of who has access (name, role, date added) and remove people who leave the club.
- Each editor logs in with their own account (Google, GitHub or email). No shared logins.

### 6. Tokens (only if needed)
- The website needs **no token**.
- Only the one-time migration script needs a write token: API → **Tokens** → "Add API token", permission **Editor**, paste into `.env` locally, run the script, then **delete the token**.

### 7. Vercel project
- Import the GitHub repo into Vercel and set **Root Directory** to `web`. Build command `npm run generate`, output `.output/public` (Claude Code will confirm the exact settings for Nuxt).
- Add env vars in Vercel → Settings → Environment Variables: `NUXT_PUBLIC_SANITY_PROJECT_ID=wvy10b9n`, `NUXT_PUBLIC_SANITY_DATASET=production`.

### 8. Create a Vercel deploy hook
Vercel → project → **Settings** → **Git** → **Deploy Hooks** → name "Sanity publish", branch `main` → **Create Hook** → copy the URL. Treat the URL like a password.

### 9. Connect Sanity to the deploy hook
sanity.io/manage → project → **API** → **Webhooks** → **Create webhook**:
- Name: "Vercel rebuild"
- URL: the deploy hook URL from step 8
- Dataset: `production`
- Trigger on: Create, Update, Delete
- Filter: leave empty (any published change) or e.g. `_type in ["newsPost","game","siteSettings","sponsor","team","player","club"]`
- Drafts: off (only published changes trigger a rebuild)
- HTTP method: POST

Test: publish a small change in the Studio → a new deployment appears in Vercel within seconds → the change is live after the build (~1–2 min).

### 10. Hand over
- Send editors the Studio link and `docs/editor-guide.md`.
- Store the important things in one place the board can access: Sanity org owner login, Vercel login, domain/DNS login, the deploy hook (Vercel can always regenerate it).
