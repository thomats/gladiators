# Design handoff: Gladiators beider Basel (Phase 1)

Read together with `CLAUDE.md` and `sanity-setup.md` (CMS code + setup guide). Where they differ, this file reflects the approved design.

**Order of work:** 1) Phase 1 landing page with `content/site.ts`, deploy to Vercel. 2) Sanity per `sanity-setup.md` Part A (standalone Studio in `studio/`, Nuxt in `web/`), then news pages from Sanity. Don't block the first deploy on Sanity.

Design source (Claude Design canvas): https://claude.ai/artifact/HXUg21vUHwxo8JCYj6eocF
The artboard HTML files are in `design/` (`Main` = landing desktop, `Mobile` = landing mobile, `NewsList*`, `Article*`). They are static mockups (inline styles, placeholder boxes), **not** production code. Rebuild them as Nuxt components with Tailwind; use them as the visual and spacing reference.

---

## 1. Scope for launch

| Page | Route | Status |
|---|---|---|
| Landing page | `/` | Ship now |
| News overview | `/news` | Designed; ship now only if there are real articles (hardcoded in `content/site.ts`), otherwise hide |
| News article | `/news/[slug]` | Same as above |
| Kontakt | `/kontakt` | Ship now (see §5) |
| Impressum, Datenschutz | `/impressum`, `/datenschutz` | Required. Simple text pages using the article body styles. Text: `TODO` (board) |

No CMS yet (see CLAUDE.md Phase 1). All content goes in `content/site.ts`. News articles for now: an array in `content/site.ts`, shaped like the future Sanity `newsPost`, so migration is a copy job.

**No broken links at launch.** The main nav uses in-page anchors (`/#news`, `/#tabelle`, `/#partner`, `/#kontakt`, `/#tickets`). Hide any section, nav item or link whose target or content doesn't exist yet.

---

## 2. Design tokens

### Colours (Tailwind theme + CSS variables)
| Token | Hex |
|---|---|
| `purple` | `#4C2A8A` (changed 30.11.2026, was #532C6D; logo SVGs keep their own colours) |
| `black` | `#231F20` |
| `silver` | `#CDCBCC` |
| `lilac` | `#EEE9F2` |
| `grey` | `#6B6B6B` |
| `white` | `#FFFFFF` |

Rules: never `#000`. Never purple text/icons on black: use white or silver there.

### Typography
- **Display: Saira** (variable, `wdth` + `wght`). Class `display`: uppercase, weight 800, `font-stretch: 87.5%`, line-height 0.95, letter-spacing 0.01em. Very short labels such as "NLA" / "U19" or the date can use `font-stretch: 62.5%`.
- **Label: Saira** uppercase, weight 600, letter-spacing 0.12em, 12–14px. Used for nav, buttons, meta (date · category), small section labels.
- **Body: Barlow** (default in the mockup; Inter was the alternative, final choice still open: make it one token so it's a one-line change). Desktop 18px / 1.55; article body 19px / 1.7 (mobile 17px).
- Self-host via `@nuxt/fonts`. The mockups load Google Fonts only because they're mockups; **production must not**.

### Type scale used (desktop → mobile)
- Hero H1: 120 → 60
- Page H1 (News): 96 → 56; Article H1: 80 → 44
- Section H2: 64 → 40 (Partner: 48 → 36; Tabelle panel: 60 → 40)
- Card headline: large 40–48 → 28–30; small 24–26 → 19

### Spacing, shape
- Container: `max-width: 1200px`, side padding 40px (mobile 20px). Tabelle panel container is 1280px.
- Section vertical padding: 112px desktop (Partner 96px), 64px mobile.
- Radius: 4px for images, cards, buttons; 8px for the dark Tabelle panel; filter chips fully rounded.
- Touch targets ≥ 44px.

---

## 3. Signature element: `PhotoAccent`

A purple block with one slanted edge sitting behind a photo, offset so it shows on two sides. The client likes this; it's the site's signature.

```
wrapper: position: relative; padding: 32px 0 32px 32px      (shape on the left)
         padding: 40px 40px 40px 0                         (shape on the right, Tickets)
shape:   position: absolute; top/bottom 0; width: 72%; background: purple; radius 4px;
         left:  clip-path: polygon(0 0, 100% 0, 78% 100%, 0 100%)
         right: clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%)
photo:   position: relative
mobile:  offset 20px instead of 32/40px
```
Props: `side: 'left' | 'right'`, `color` (purple on white/lilac; silver or lilac on black). Use it at most once or twice per page, only behind real photos, and alternate sides down the page.

**Alignment rule:** when a `PhotoAccent` image sits next to another column (landing News), give the other column the same top offset (32px) so the photo tops line up.

---

## 4. Components

`components/ui`: `Button` (primary: purple bg/white text; on dark: white bg/purple text; outline: 2px purple or silver), `ArrowLink` (label + 22×12 arrow icon), `Section`, `Container`, `Chip`.

`components/site`:
- `SiteHeader`: white, 84px (mobile 64px), bottom border silver. Desktop: horizontal logo (213×60) + nav (News → `/news` · Tabelle → `/#tabelle` · Partner → `/#partner` · Kontakt → `/kontakt`) + purple "Tickets" button. Hide items whose target is hidden. Mobile: shield (44×46) + "Tickets" button + hamburger (menu panel not designed yet: simple full-width list of the same links).
- `SiteFooter`: **black** (`#231F20`) background (purple footer made the on-dark logo unreadable); horizontal on-dark logo; columns Kontakt (`hello@baselgladiators.ch`, Stadion Rankhof, Basel) · Mitspielen ("Probetraining anfragen" mailto) · Folge uns (TODO links) · Rechtliches (Impressum, Datenschutz); © line.
- `HeroSection`: full-width photo with dark treatment, overline "American Football · Nationalliga A", H1 "Football für beide Basel", intro text, buttons "Tickets" (white) and "Zur Tabelle" (outline). No stars.
- `NewsTeaser` (variants `featured` / `small` / `row` for mobile lists), `NewsGrid`.
- `StandingsPanel`: dark (`black`) rounded panel. White table card on one side; heading on the other: "Tabelle NLA" (white) / "Saison 2027" (silver), both `white-space: nowrap`, **top-aligned** with the table; arrow link "Ganze Tabelle" (hide until `/tabelle` exists). Table in Saira uppercase: rank · logo+team · Sp · S · N · PF · PA · Pct (mobile: rank · team · S · N · Pct). Header row lilac. Gladiators row: lilac bg, purple bold text, real shield. Others: team logo placeholder.
- `TicketsSection`: white bg. Left: label, H2 "Sichere dir jetzt deine Tickets", 3 rows (Nächstes Heimspiel / Gegner / Ort), purple button "Zum Ticketshop →". Right: `PhotoAccent` side right. **Needs an off-season state** (no game scheduled), not designed yet; suggest "Spielplan 2027 folgt" + newsletter or season-ticket teaser.
- `PartnerStrip`: logo boxes + "Partner werden →" mailto.
- `ArticleBody`: max-width 720px; styles for p, h2 (purple display), figure + figcaption (14px grey, "Foto: …"), blockquote (purple display text with «», label footer), links.

---

## 5. Page structures

**Landing (`/`)**: Header → Hero → News (featured + 2 small, "Alle News →") → Tabelle → Tickets → Partner → Footer. All sections on white except hero (photo) and the dark Tabelle panel.

**News overview (`/news`)**: Header → "Aktuell / News" H1 + filter chips (Alle, NLA, U19, U16, Flag, Verein; mobile: horizontal scroll) → newest article large with `PhotoAccent` + "Weiterlesen" → grid of 6 (3 columns; mobile: thumbnail rows) → "Weitere News laden" → Footer. Filtering can be client-side over the static list.

**Article (`/news/[slug]`)**: Header → "← Alle News" → date · category → H1 (purple) → lead → cover with `PhotoAccent` (left) + caption → body (720px) → "Weitere News" (3) → Footer.

---

**Kontakt (`/kontakt`)**: Header →
1. Intro: label "Kontakt", H1 "Schreib uns" (96 → 56, purple), intro paragraph, `hello@baselgladiators.ch` as a large mailto link (display font, `font-stretch: 75%`, 48 → 28px, purple, 4px purple underline).
2. Four topics as **open columns, no boxes**: each has a 1px silver line on top, label, H2 (30 → 24, purple), one line of text, arrow link "E-Mail schreiben". The whole column is one mailto link with a prefilled subject (Probetraining, Partnerschaft, Medienanfrage, Anfrage); all go to `hello@` until the club has dedicated addresses. Hover: underline the H2. Desktop 4 columns (gap 32/40px); mobile stacked.
3. Training: same dark rounded panel as the standings panel. Left: H2 "Training" (white) + "Winter · bis 28.03.2027" (silver), short note, white button "Probetraining anfragen" (mailto). Right: rows Tage / Zeit / Ort in display font (30 → 24px, white) with silver labels; "Karte öffnen ↗" as its own line under the place name (12px gap), linking to OpenStreetMap. Data: Dienstag & Freitag, 20:30–22:00, Kunstrasen St. Jakob. Keep it in one place (`site.ts` → Sanity `trainingInfo`), so the season can change without code. The note "melde dich vorher kurz, damit wir dich erwarten" still needs the club's OK.
4. Stadion Rankhof: label "Heimspiele", H2, rows Adresse (Grenzacherstrasse 405, 4058 Basel; to be confirmed by the club) / Anreise (TODO, hide) / Postadresse Verein (TODO, hide), external links "Route in OpenStreetMap ↗" and "Google Maps ↗". Right: `PhotoAccent` side right with a stadium photo (hide the photo block until there's one with rights). **No map embeds.**
→ Footer.

No contact form (would need a backend or a third-party service).

## 6. Assets

`web/public/logo/` (made from `Gladiatorlogo_vektor.pdf` by direct conversion, not redrawn):
- `gladiators-logo-horizontal.svg`: header
- `gladiators-logo-horizontal-on-dark.svg`: footer (white "BEIDER BASEL"; **still needs board approval**)
- `gladiators-shield.svg`: mobile header, favicon, standings row, game card
- `gladiators-wordmark.svg`, `gladiators-wordmark-on-dark.svg`
- Not yet made: stacked version (shield above wordmark).

Favicon/app icon: generate from the shield. OG image: shield + wordmark on purple (1200×630).

---

## 7. Content and placeholders

Copy in the mockups is German draft text (Swiss: "ss", dates `TT.MM.JJJJ`). Keep everything marked `TODO` as a clearly visible placeholder or hide it. **Never invent** scores, opponents, dates, prices, quotes or articles.

Known real data:
- NLA 2027 teams (client-supplied): Bern Grizzlies, Calanda Broncos, Winterthur Warriors, Basel Gladiators, Geneva Seahawks, St. Gallen Bears, Thun Tigers, Langenthal Invaders. Pre-season: all counts 0, Pct "–". (Spelling "Langenthal" assumed; confirm.)
- Contact: `hello@baselgladiators.ch`. Home: Stadion Rankhof, Basel.

Still missing before launch: hero/action/news photos with usage rights, ticket shop URL, next home game, other teams' logos (+ permission), social links, Impressum/Datenschutz text, domain/DNS access (`baselgladiators.ch`?), Vercel account.

## 8. Decisions made during design (for the PR summary)
- Sections: Teams, About and Mitspielen were removed from the landing page; recruiting lives in the footer.
- Hover: links darken to black (on dark: to silver); news cards turn the headline purple.
- Mobile nav menu, off-season tickets state, team pages and `/tabelle` are not designed yet.
