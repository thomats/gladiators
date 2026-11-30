# CLAUDE.md — Gladiators beider Basel Website

## Project overview

Official website for **AFC Gladiators beider Basel**, an American Football club playing in the Swiss **Nationalliga A (NLA)**. Home games are played at **Stadion Rankhof, Basel**. The club also hosts the **Swiss Bowl** (final) in Basel (contract 2026–2028).

The club currently has **no website**. The goal is to ship a landing page fast, then add features page by page.

Core features (in priority order):
1. Landing page (ship first)
2. News
3. Schedule & scores
4. Roster
5. Standings

The site is maintained by **volunteers**. Every decision should favour low maintenance: no servers to patch, no plugin updates, and editing content without touching code.

### Teams / sections

- **Gladiators NLA** (men's first team, main focus)
- **Gladiators Juniors** (youth tackle)
- **U16 Flag Football** (in cooperation with Fraumatt Legions)
- **Gladiators Cheerleaders**

Confirm the final list of teams with the board before building team pages.

### Brand

- Wordmark: "GLADIATORS / BEIDER BASEL"; crest: shield with helmet, axe and sword, three stars
- Tone: confident, local, community-driven. Basel pride.
- The club's Word design guide is the source for colours and logo rules. Its print-only rules (Arial, A4 margins, "no colour backgrounds") don't apply to the website.

#### Colours (taken from the vector logo)

| Token | Name | Hex | Web use |
|---|---|---|---|
| `purple` | Gladiator Purple | `#532C6D` | Primary: headings, buttons, links, accents, header/footer backgrounds |
| `black` | Gladiator Black | `#231F20` | Body text; dark sections |
| `silver` | Silver | `#CDCBCC` | Borders, dividers; text on dark backgrounds |
| `lilac` | Light Lilac | `#EEE9F2` | Light section backgrounds, table stripes, highlight boxes |
| `grey` | Grey | `#6B6B6B` | Secondary text, captions, meta info (dates, positions) |
| `white` | White | `#FFFFFF` | Main background |

Use pure `#231F20`, never `#000000`.

Contrast (WCAG):
- White on purple: 10.8:1 ✅. Purple on lilac: 9.0:1 ✅. Grey on white: 5.3:1 ✅. Silver on black: 10.1:1 ✅
- **Purple on black: 1.5:1 ❌.** Never put purple text or purple-only icons on black/dark backgrounds. Use white or silver there instead.
- Never use purple for long body text; it's for headings and accents.

#### Logo

- Master file: `Gladiatorlogo_vektor.pdf` (vector). Web versions are in `public/logo/` as SVG (plus PNG for previews). Do not redraw, trace or recolour them.
- **Shield and wordmark are independent elements.** They can be used together or on their own, and don't always need to sit side by side.

| File | Use |
|---|---|
| `gladiators-logo-horizontal.svg` | Shield + wordmark side by side: desktop header, footer |
| `gladiators-logo-stacked.svg` | Shield above wordmark: hero, centred layouts, social images |
| `gladiators-shield.svg` | Shield only: mobile header, favicon/app icon, player cards, watermarks, small spaces |
| `gladiators-wordmark.svg` | "GLADIATORS / BEIDER BASEL" only: banners, headlines, where the shield appears elsewhere on the page |
| `*-on-dark.svg` | Same layouts for **purple or black backgrounds** ("BEIDER BASEL" in white instead of black) |

- Light backgrounds (white, lilac): use the standard files.
- Dark backgrounds (purple, black): use the `-on-dark` files. The **shield works on any background** as it is.
- On photos: only on a dark, calm area of the image or with a dark overlay, using the `-on-dark` files.
- Keep proportions and leave clear space around it (at least the height of "BEIDER BASEL").
- The `-on-dark` versions are a proposal and still need the board's OK.

### Typography

- **Display / headings: [Saira](https://fonts.google.com/specimen/Saira)** (variable font with weight and width axes)
  - Use for: page and section headings, news headlines, player names on roster cards, scores, game cards, buttons/labels
  - Style: uppercase, bold (600–800); use the condensed end of the width axis for long names and tight spaces such as player cards and scoreboards
- **Body text: TBD.** Suggestions: Inter or Barlow. Must be readable at small sizes on mobile.
- **Self-host all fonts** via `@nuxt/fonts` (files are downloaded at build time and served from our domain). Never link to Google's font CDN at runtime.
- Do not use the logo lettering as a web font. The logo is always the SVG file.

### Language

- Primary language: **German** (Swiss conventions: use "ss", never "ß"; dates as `29.11.2026`; times as `14:00`)
- Planned: English as a second language (many import players and international fans). Don't build i18n in Phase 1, but keep all UI strings in one place so adding `@nuxtjs/i18n` later is easy.

---

## Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend | **Nuxt** (latest stable) + TypeScript | Static generation (`nuxt generate`) by default |
| Styling | **Tailwind CSS** | Design tokens from Claude Design go into `tailwind.config` / CSS variables |
| CMS (from Phase 2) | **Sanity** (hosted) | Standalone Studio in `studio/`, Nuxt app in `web/` (one repo, two separate apps; the Studio is never embedded in Nuxt). Sanity project `wvy10b9n`, dataset `production`; frontend uses `@nuxtjs/sanity` |
| Images | Sanity image pipeline (Phase 2+), `@nuxt/image` | Always serve responsive, modern formats |
| Hosting | **Netlify** (or Vercel / Cloudflare Pages, decide once) | Free tier; Sanity publish webhook triggers a rebuild |
| Domain | `gladiators.ch` | Already used on club letterhead. Confirm who controls the DNS |

### Rules

- **No backend code of our own.** All dynamic content comes from Sanity.
- **No WordPress, no databases to host, no servers.**
- Keep dependencies minimal. Before adding a package, check whether Nuxt or a few lines of code already cover it.
- Pages are statically generated. Exception: on game days, scores and standings may use hybrid rendering (`routeRules` with ISR/SWR) so results show up without a full rebuild. Only add this in Phase 3 if it's actually needed.

---

## Repository structure

```
gladiators/                 # repo root (one git repo)
├── CLAUDE.md, design-handoff.md, sanity-setup.md, design/
├── studio/                 # standalone Sanity Studio
└── web/                    # Nuxt app; everything below is inside web/
├── app/                    # Nuxt app (pages, components, composables, layouts)
│   ├── components/
│   │   ├── ui/             # generic building blocks (Button, Card, Section…)
│   │   └── site/           # Gladiators-specific (GameCard, PlayerCard, NewsTeaser…)
│   ├── pages/
│   ├── layouts/
│   └── assets/
├── content/
│   └── site.ts             # Phase 1: hardcoded landing page content (moves to Sanity in Phase 2)
├── public/                 # logo SVGs, favicon, og-image
└── nuxt.config.ts
```

---

## Design handoff (Claude Design → Claude Code)

The design is created in Claude Design first and then handed over to Claude Code.

When implementing the design:
1. **Extract design tokens first:** colours, font families, type scale, spacing, radii and shadows. Put them in Tailwind config / CSS variables before building any component.
2. **Build components, not pages.** Turn repeated design elements into reusable components in `components/ui` or `components/site`.
3. **Match the design faithfully** on desktop and mobile. If something is ambiguous (hover states, empty states, mobile breakpoints), make a sensible choice and list it in the PR/summary rather than guessing silently.
4. **Use the fonts from the Typography section, self-hosted** via `@nuxt/fonts`. Do not load fonts from Google's CDN. This is a Swiss/EU data protection concern.
5. **Use real content where it exists**, and clearly marked placeholders (`TODO:`) where it doesn't. Never invent results, players, scores or quotes.

---

## Phases

### Phase 1: Landing page (target: ship today)

Goal: a single, good-looking page online on the real domain. **No CMS yet.** All content lives in `content/site.ts` so it's quick to edit and easy to migrate later.

Sections (adjust to the final design):
- **Hero:** logo, short claim, primary call to action (e.g. "Nächstes Heimspiel" or "Mitspielen")
- **About:** 2–3 sentences about the club, NLA, home at Rankhof
- **Teams:** cards for NLA, Juniors, Flag, Cheerleaders
- **Swiss Bowl in Basel:** highlight that the final is hosted at Rankhof
- **Join us / Training:** how to start playing, contact
- **Sponsors:** logo strip (placeholder if logos aren't ready)
- **Footer:** contact email, social links, links to Impressum and Datenschutz

Phase 1 also includes:
- `/impressum` and `/datenschutz` pages (text supplied by the board; use placeholders until then)
- Favicon, Open Graph image, page title and meta description
- Lighthouse: aim for ≥ 90 in all categories
- Deploy to hosting and connect the domain

Definition of done: the page is live on the domain, looks right on mobile, and has no broken links.

### Phase 2: Sanity setup + News

- Sanity Studio already initialised in `studio/` (project `wvy10b9n`, dataset `production`)
- Move the landing page content from `content/site.ts` into a Sanity `siteSettings` singleton
- `newsPost` schema; pages `/news` (list) and `/news/[slug]` (detail)
- Latest 3 news on the landing page
- Publish webhook → hosting rebuild
- Write a short **editor guide** (`docs/editor-guide.md`, in German) for volunteers

### Phase 3: Schedule & scores

- `game` schema (one record covers both the fixture and the result)
- `/spielplan`: upcoming and past games, filterable by team and season
- "Next game" and "Last result" blocks on the landing page
- Game-day behaviour: decide whether rebuild-on-publish is fast enough, otherwise use hybrid rendering for these routes

### Phase 4: Roster

- `player` schema; `/teams/[team]` with roster grouped by unit (Offense / Defense / Special Teams)
- **Respect `showOnWebsite`:** hidden players must never be rendered or included in the static output
- For players under 18: show photos and full names only with consent (see Privacy)

### Phase 5: Standings

- Standings are **calculated from game results**, not entered by hand
- `/tabelle`: per team and season (W, L, T, PF, PA, Diff, Pct)
- If the league (SAF) publishes official standings, consider using those as the source of truth instead. Check before building.

### Later / nice to have

- English version (`@nuxtjs/i18n`)
- Game-day page (tickets, directions to Rankhof, parking, food)
- Sponsor page with packages
- Photo galleries
- Merch link

---

## Content model (Sanity, from Phase 2)

```ts
team         { name, slug, league, season[], description, image, order }
season       { year, label }                       // e.g. 2027
game         { team→, season→, date, kickoffTime, opponent, opponentLogo?,
               homeAway: 'home'|'away', venue, competition: 'regular'|'playoff'|'swissbowl'|'friendly',
               status: 'scheduled'|'final'|'postponed'|'cancelled',
               scoreOwn?, scoreOpponent?, ticketUrl?, recap→newsPost? }
player       { firstName, lastName, number, position, unit: 'offense'|'defense'|'specialTeams',
               team→, seasons[]→, photo?, nationality?, isImport?, isMinor, showOnWebsite, bio? }
staff        { name, role, team→, photo?, showOnWebsite }
newsPost     { title, slug, publishedAt, coverImage, excerpt, body (portable text),
               team→?, relatedGame→? }
sponsor      { name, logo, url, tier, order }
siteSettings { claim, heroImage, about, contactEmail, socialLinks[], trainingInfo, nextHomeGameOverride→? }
```

Rules:
- Every field shown to visitors must have a clear German label and help text in the Studio.
- Required fields must be validated (e.g. a `final` game needs both scores).
- Keep the Studio simple: hide fields editors don't need and group the rest logically.

---

## Privacy & legal (Switzerland)

- Follow the Swiss Data Protection Act (**nDSG/revDSG**)
- **No tracking, no cookies** unless strictly necessary. If analytics are wanted later, use a cookieless, privacy-friendly tool and update the Datenschutz page.
- **No third-party embeds** (Google Fonts, YouTube, Instagram widgets, Google Maps) without a privacy-friendly alternative or a click-to-load placeholder
- **Minors:** players under 18 are not shown with photo or full name unless consent is recorded (`isMinor` + `showOnWebsite`)
- Impressum and Datenschutzerklärung must be reachable from every page

---

## Conventions

- TypeScript everywhere; no `any` without a comment explaining why
- Components: `PascalCase.vue`, `<script setup lang="ts">`
- Routes in German: `/news`, `/spielplan`, `/teams`, `/tabelle`, `/kontakt`, `/impressum`, `/datenschutz`
- Accessibility: semantic HTML, alt text on every image, visible focus states, colour contrast AA (check purple on black carefully)
- Mobile first; most visitors will be on phones, especially on game day
- Images: always set width/height, lazy-load below the fold

## Commands

```bash
npm install
npm run dev          # local dev server
npm run generate     # static build
npm run preview      # preview the static build
# Nuxt (in web/)
cd web && npm run dev
# Sanity Studio (in studio/)
cd studio && npm run dev
cd studio && npx sanity deploy
```

## Don'ts

- Don't invent sports data (scores, players, stats, quotes). Use `TODO:` placeholders.
- Don't add a CMS, auth or database in Phase 1.
- Don't hardcode content inside components. It belongs in `content/site.ts` (Phase 1) or Sanity (Phase 2+).
- Don't load assets from external CDNs.
- Don't commit secrets. Sanity tokens go in `.env`, which is gitignored.

---

## Open questions (for the board)

- [ ] Final list of teams/sections to show
- [ ] Approve the `-on-dark` logo versions (white "BEIDER BASEL" for dark backgrounds)
- [ ] Domain: letterhead says `gladiators.ch`, the design guide uses `sponsors@baselgladiators.ch`. Which one is the club's, and who controls the DNS?
- [ ] Contact email for the website (currently `afcgladiators@gmail.com` on letterhead)
- [ ] Social media links
- [ ] Impressum details and Datenschutz text
- [ ] Sponsor logos and permission to display them
- [ ] Hero photo(s) with usage rights
- [ ] Who will edit content (names → Sanity accounts)
- [ ] English version: needed for launch or later?
