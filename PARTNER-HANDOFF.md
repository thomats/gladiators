# Handoff: partner page (`/partner`)

Scope of this handoff: **only the partner page** plus the Sanity content it needs. Read together with `CLAUDE.md`, `design-handoff.md` and `sanity-setup.md` for tokens, components, `PhotoAccent` and the privacy rules.

Design reference (static mockups, not production code): `design/Partner.dc.html` (desktop) and `design/PartnerMobile.dc.html` (mobile).
Canvas: https://claude.ai/artifact/HXUg21vUHwxo8JCYj6eocF

Base purple is `#4C2A8A`.

Tiers follow the club's sponsoring dossier 2027 (`Gladiators_Sponsoring_2027.pdf`): **Hauptsponsor** = package *Franchise*, **Gold-Partner** = *All-Pro*, **Silber-Partner** = *Starter*, **Bronze-Partner** = *Rookie*. There is no "Supporter" tier.

---

## 1. Route and navigation

- New page `pages/partner.vue` → `/partner`, always prerendered. Even with no sponsors it has content (intro + "Partner werden").
- Header nav: **"Partner" → `/partner`** (replaces the old `/#partner` anchor). `aria-current="page"` + purple underline on this page, same as Teams.
- The footer's navigation column uses the same list, so Partner appears there too.
- The landing page's partner strip and its "Partner werden" link are **not part of this handoff**. Leave them as they are.

## 2. Page structure (desktop → mobile)

1. **Intro**
   - Label "Partner" (grey), H1 "Unsere Partner" (96 → 52px, purple), one sentence (21px desktop).
   - Desktop: a purple button "Partner werden" on the right, aligned to the bottom of the intro. It jumps to `#partner-werden`.
   - Mobile: the same jump. In the mockup it's a text link; **make it a full-width purple button on mobile** (agreed with the client).
2. **Hauptsponsor**: group header (H2 40 → 28px, purple, 1px silver line below).
   - Desktop: a large logo tile (flex 1.4, height 240px) on the left; on the right, the partner's description (20px) and an arrow link "Zur Website ↗".
   - Mobile: stacked, tile 160px high.
   - If there are several main sponsors, repeat the block.
3. **Gold-Partner**: header + logo tiles, 3 columns (160px high) on desktop, 2 columns (104px) on mobile.
4. **Silber-Partner**: header + logo tiles, 4 columns (128px) on desktop, 2 columns (88px) on mobile.
5. **Bronze-Partner**: header + logo tiles, 5 columns (104px) on desktop, 3 columns (72px, padding 10px) on mobile.
6. **Partner werden** (`id="partner-werden"`), with a 1px silver line on top:
   - Desktop: game-day photo with `PhotoAccent` **side left**, 4:5, on the left (flex 1.2). On the right: label "Sponsoring", H2 "Partner werden" (64 → 40px), intro text, benefits list, buttons.
   - Mobile order: label, H2, photo (3:2, accent left), text, benefits, buttons (stacked, full width).
   - Benefits: open rows like the rest of the site (1px silver line between rows). Title in display font (22 → 20px), one line of grey text below.
   - Buttons: primary "Sponsoring anfragen" (`mailto:sponsors@baselgladiators.ch?subject=Partnerschaft`), secondary outline "Sponsoring-Dossier (PDF)", **shown only if a PDF is uploaded**.
8. Footer.

**Empty states:** every tier (2–5) is hidden when it has no sponsors. With no sponsors at all, the page is just intro + "Partner werden", which is the intended state at launch. Hide the photo block if no photo is set.

## 3. Logo tiles (`components/site/SponsorTile.vue`)

- Lilac background (`#EEE9F2`), radius 4px, **no border**; hover background `#E3DBEC`.
- The logo is centred and contained: `object-fit: contain`, max 70% of the tile width, max 60% of the tile height, padding 24px (16px on mobile). Logos must never be cropped or stretched.
- Prefer SVG uploads. Raster logos are requested from Sanity with a transparent-friendly format (PNG/WebP) and `fit=max`. No `/_ipx` URLs.
- The whole tile links to the sponsor's website: `target="_blank"`, `rel="sponsored noopener"`. If there's no URL, the tile is not a link.
- `alt` = sponsor name. With no logo, show the name as text in the tile (Saira uppercase, grey) instead of an empty box.

## 4. Sanity changes (studio/)

German titles and help text on every field, as before.

### `sponsor` (new, or replaces the CLAUDE.md placeholder)
| Field | Type | Notes |
|---|---|---|
| `name` | string, required | also the logo's alt text |
| `tier` | string list, required | `hauptsponsor` / `gold` / `silber` / `bronze`, labelled "Hauptsponsor (Franchise)", "Gold-Partner (All-Pro)", "Silber-Partner (Starter)", "Bronze-Partner (Rookie)" so editors can match the contract |
| `logo` | image (SVG/PNG), required | help text: "Am besten SVG, sonst PNG mit transparentem Hintergrund, mind. 600 px breit." |
| `url` | url (http/https) | optional |
| `description` | text, max ~200 chars | only shown for `hauptsponsor`; hidden for other tiers |
| `order` | number | sort within the tier; then by name |
| `showOnWebsite` | boolean, **default false** | help text: "Erst ankreuzen, wenn der Partner die Verwendung seines Logos erlaubt hat." |

Preview in lists: logo + "Name · Tier".

### `partnerPage` (singleton, new)
| Field | Type | Notes |
|---|---|---|
| `intro` | text | intro sentence |
| `becomePartnerText` | text | intro of the "Partner werden" section |
| `benefits` | array of `{title, text}` | max 6; order is display order |
| `photo` | image + `alt` + `credit`, hotspot | game-day photo |
| `dossier` | file (PDF only) | optional; button hidden when empty |
| `contactEmail` | string (email) | default `sponsors@baselgladiators.ch` |

Studio structure: a new group **"Partner"** with the singleton **"Partner-Seite"** (can't be created twice or deleted) and the list **"Sponsoren"** grouped by tier.

### Content to seed in `production` (singleton only, real copy from the design)
- intro: "Unsere Partner machen Football in Basel möglich. Danke für eure Unterstützung!"
- becomePartnerText: "Mit deinem Unternehmen Football in Basel stärken – vom Fanionteam bis zum Nachwuchs. Wir stellen gemeinsam ein passendes Paket zusammen."
- benefits (from the club's dossier, "Warum Sponsoring bei uns?", addressed with "du" like the rest of the site):
  1. **Lokal sichtbar**: "Dein Name bei jedem Heimspiel, online und auf dem Feld – mitten in Basel und der Region."
  2. **Junge, treue Fans**: "Football zieht ein junges Publikum an, das zu seinem Team hält, Saison für Saison."
  3. **Echte Wirkung**: "Dein Beitrag geht nicht in Verwaltung, sondern direkt auf den Platz."
- contactEmail: `sponsors@baselgladiators.ch`
- dossier: the club uploads `Gladiators_Sponsoring_2027.pdf` itself in the Studio (not seeded by code).
- **No sponsors in `production`.** The club adds them once logos and permission are in hand.

### Test data (`development` only)
1 Hauptsponsor, 3 Gold, 4 Silber, 6 Bronze with names like "Test Partner 01", simple placeholder logos (also one very wide and one very tall logo to test containment), one sponsor with `showOnWebsite: false`, the three benefits above.

### Queries (`web/app/queries/partner.ts`)
- Filter `showOnWebsite == true` and published only; never fetch hidden sponsors.
- Group by tier in the query or in code; sort by `order`, then name.
- Run `npm run typegen`.

### Rebuild
The publish webhook must include `sponsor` and `partnerPage` in its filter, if it uses one (sanity.io/manage → API → Webhooks).

## 5. Acceptance checks

- `/partner` builds with sponsors (development) and without any (production): no empty headers, no empty tiles, no dossier button without a PDF.
- The hidden test sponsor's name and logo asset ID appear nowhere in `.output/public`.
- The wide and tall test logos are fully visible inside their tiles.
- Nav and footer link to `/partner`; `aria-current` on the page.
- Lighthouse on `/partner` (mobile + desktop): Accessibility, Best Practices, SEO 100; Performance ≥ 90.
- Type checks pass for `web/` and `studio/`.

## 6. Editor guide (docs/editor-guide.md, German)

Add a section "Partner und Sponsoren": adding a sponsor (tier = package from the contract: Franchise → Hauptsponsor, All-Pro → Gold, Starter → Silber, Rookie → Bronze; logo, link), the logo rules (SVG, or PNG with transparent background), **only tick "Auf Website anzeigen" once the partner has allowed it**, how to change the text, the benefits and the dossier on "Partner-Seite".

## 7. Prompt for Claude Code

> Read PARTNER-HANDOFF.md (with CLAUDE.md, design-handoff.md and sanity-setup.md for context). Implement the Sanity types sponsor and partnerPage in studio/ as in §4, including the Studio structure, run typegen, and seed the development dataset with the test data from §4. Then build /partner in web/ from design/Partner.dc.html and design/PartnerMobile.dc.html, including the mobile button change in §2. Point the Partner nav item to /partner. Run the acceptance checks in §5 and show me screenshots (desktop + 390px, with and without sponsors) before committing. Don't deploy the Studio or touch production until I confirm.
