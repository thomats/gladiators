# Handoff: team pages (`/teams/[team]`)

Scope of this handoff: **only the team pages** (NLA, U19, U16) plus the Sanity content types they need. Read together with `CLAUDE.md`, `design-handoff.md` and `sanity-setup.md` (tokens, components, `PhotoAccent`, privacy rules).

Design reference (static mockups, not production code): `design/Team.dc.html` (desktop), `design/TeamMobile.dc.html` (mobile), `design/PlayerCards.dc.html` (card variants).
Canvas: https://claude.ai/artifact/HXUg21vUHwxo8JCYj6eocF

---

## 1. Routes and navigation

| Route | Content |
|---|---|
| `/teams/nla` | Herren NLA |
| `/teams/u19` | Junioren U19 |
| `/teams/u16` | Junioren U16 |
| `/teams` | Redirect to `/teams/nla` (no overview page) |

- One dynamic page `pages/teams/[team].vue`, prerendered for every team with `showOnWebsite == true`.
- Header nav: add **"Teams" → `/teams/nla`** between News and Spielplan; `aria-current="page"` + purple underline on team pages. Hide the nav item if no team is published.
- A team with no published players and no staff still gets its page, with the roster area replaced by one line: "Der Kader für die Saison {Jahr} folgt."

## 2. Page structure (desktop → mobile)

1. **Team switcher**: pill links NLA · U19 · U16 (active one filled purple, `aria-current="page"`); only teams that exist.
2. **Intro**: label "{league} · Saison {year}" (grey), H1 team name (96 → 56px, purple), one intro sentence (`team.description`), team photo with `PhotoAccent` (left, 16:9). Desktop: text left, photo right. Mobile: stacked. Hide the photo block if there is no photo.
3. **Roster groups**, in this order: **Offense**, **Defense**, **Special Teams**, **Coaches & Staff**.
   - Group header: H2 (40 → 28px, purple) + count label ("10 Spieler", "4 Personen"), 1px silver line below.
   - Grid: 5 columns desktop (gap 40px rows / 24px columns), 2 columns mobile (24 / 12px).
   - Empty groups are hidden.
   - Sort players by position order (see §4), then by number. Staff by `order`, then name.
4. Footer.

Section spacing: 80px between groups on desktop, 48px on mobile; 112px bottom padding (72px mobile).

## 3. Player card (`components/site/PlayerCard.vue`)

```
article.pcard (flex column, gap 12px)
├── .pimg   aspect-ratio 4/5, radius 4px, overflow hidden, position relative
│   ├── portrait image (object-fit cover, Sanity hotspot)          ← or no-photo fallback
│   ├── .pband  absolute, bottom 0, height 34%, background purple,
│   │           clip-path: polygon(0 38%, 100% 0, 100% 100%, 0 100%)
│   └── .pnum   absolute, left 14px, bottom 8px; Saira 800, font-stretch 62.5%,
│               white, 56px (mobile 40px), line-height 1
└── text (gap 4px)
    ├── first name  Saira 600 uppercase, letter-spacing .1em, 12px (11), grey
    ├── LAST NAME   h3, Saira 800, stretch 87.5%, 24px (20), black
    └── position    Saira 600 uppercase, 12px (11), purple  (e.g. "WR")
```

Variants (see `PlayerCards.dc.html`):

| Variant | When | Rendering |
|---|---|---|
| Standard | photo present | as above |
| No photo | adult without photo | lilac (`#EEE9F2`) box with the shield (`gladiators-shield.svg`) at 35% opacity, centred slightly above the middle; band + number as usual |
| Minor without consent | `isMinor && !consentPhotoAndName` | no photo (no-photo fallback), first name + **last initial** ("N."), number and position as usual |
| Staff | staff document | no band, no number; `role` instead of position |

Accessibility: the image `alt` is `"Porträt von {Vorname} {Nachname}"`; the fallback shield is decorative (`alt=""`). The number is visible text, not part of the image. Cards are not links (no player detail pages yet).

Images: request from Sanity at 4:5 with hotspot, widths ~240/480/720 for `srcset`, modern formats, width/height set, lazy-loaded (all cards are below the fold). **Same rule as the hero fix: no `/_ipx` URLs in the static build.**

## 4. Sanity changes (studio/)

These types are new or replace the placeholders from `CLAUDE.md`. German titles and help text on every field.

### `team`
| Field | Type | Notes |
|---|---|---|
| `name` | string, required | "Herren NLA", "Junioren U19", "Junioren U16" |
| `slug` | slug, required | `nla`, `u19`, `u16` (route) |
| `shortName` | string, required | Switcher label: "NLA", "U19", "U16" |
| `league` | string | e.g. "Nationalliga A" |
| `season` | reference → `season` | shown in the intro label |
| `description` | text, max ~200 chars | intro sentence |
| `teamPhoto` | image + `alt` (required if image) + `credit` | hotspot on |
| `order` | number | switcher order |
| `showOnWebsite` | boolean, default true | |

### `player`
| Field | Type | Notes |
|---|---|---|
| `firstName` | string, required | |
| `lastName` | string | **hidden and must stay empty** when `isMinor && !consentPhotoAndName` |
| `lastInitial` | string, max 1 char | **only shown** when `isMinor && !consentPhotoAndName`; required then |
| `number` | number 0–99, integer | warning (not error) if another published player in the same team has it |
| `position` | string list | QB, RB, FB, WR, TE, OL, DL, LB, CB, S, K, P, LS (German help text explains each) |
| `team` | reference → `team`, required | |
| `photo` | image + hotspot | **hidden and must stay empty** for minors without consent; help text: portrait 4:5, min. 800×1000 px |
| `isMinor` | boolean, required | help text: review every season |
| `consentPhotoAndName` | boolean | only visible when `isMinor`; help text: "Nur ankreuzen, wenn die schriftliche Einwilligung der Eltern vorliegt." |
| `showOnWebsite` | boolean, default **false** for minors, true for adults | |

- **Unit is derived, not entered:** Offense = QB, RB, FB, WR, TE, OL; Defense = DL, LB, CB, S; Special Teams = K, P, LS. Position order for sorting = the list order above.
- Validation: custom rule that **errors** if `isMinor && !consentPhotoAndName` and `lastName` or `photo` is set (so the data never reaches the public dataset).
- Do **not** add birth dates, addresses, phone numbers or consent details (who/when) to Sanity. The dataset is public. Consent records stay with the club offline.
- Preview in lists: "#00 Vorname N. · WR".

### `staff`
| Field | Type | Notes |
|---|---|---|
| `name` | string, required | |
| `role` | string, required | e.g. "Head Coach", "Offensive Coordinator" |
| `team` | reference → `team`, required | |
| `photo` | image + hotspot | optional |
| `order` | number | |
| `showOnWebsite` | boolean, default true | |

### Studio structure
New group **"Teams & Kader"** with: Teams · Spieler (one filtered list per team: "Spieler NLA", "Spieler U19", "Spieler U16") · Staff. Initial value templates "Neuer Spieler NLA" etc. that preset `team` (and `isMinor: true` for U19/U16).

### Queries (web/app/queries/teams.ts)
- Every query filters `showOnWebsite == true` (team, player, staff) and published documents only.
- Player projection must never return `lastName` or `photo` when `isMinor && !consentPhotoAndName` (belt and braces, even though validation prevents the data):
  ```groq
  "lastName": select(isMinor && !consentPhotoAndName => null, lastName),
  "lastInitial": select(isMinor && !consentPhotoAndName => lastInitial, null),
  "photo": select(isMinor && !consentPhotoAndName => null, photo)
  ```
- Run `npm run typegen` after the schema changes.

### Rebuild
The existing publish webhook must include `team`, `player`, `staff` in its filter (check the filter in sanity.io/manage → API → Webhooks).

### Test data
Seed the **`development`** dataset only: 3 teams, ~25 players across positions with names like "Test" / "Spieler 01", a few without photo, and 3 minors without consent in U19/U16. Nothing in `production`.

## 5. Acceptance checks

- `nuxt generate` builds `/teams/nla`, `/teams/u19`, `/teams/u16` (only those with `showOnWebsite`).
- `grep` the generated `.output/public` for the last name and photo asset ID of a hidden player and of a minor without consent: **no matches**.
- Cards match `design/PlayerCards.dc.html` on desktop (5 columns) and at 390px (2 columns).
- Lighthouse on `/teams/nla` (mobile + desktop): Accessibility, Best Practices, SEO 100; Performance ≥ 90.
- Type check passes.

## 6. Editor guide (docs/editor-guide.md, German)

Add a section "Spieler und Staff erfassen": how to add a player, the photo spec (4:5, min. 800×1000 px, plain background, set the hotspot on the face), and the minors rule in plain words: *"Bei Minderjährigen ohne schriftliche Einwilligung: nur Vorname und Initiale, kein Foto. Das Studio lässt anderes gar nicht speichern."*

## 7. Prompt for Claude Code

> Read TEAMS-HANDOFF.md (and CLAUDE.md, design-handoff.md, sanity-setup.md for context). Implement the Sanity types team, player and staff in studio/ exactly as in §4 including the validation and Studio structure, run typegen, seed the development dataset with fake data, then build /teams/[team] in web/ from design/Team.dc.html, design/TeamMobile.dc.html and design/PlayerCards.dc.html. Add the Teams nav item. Run the acceptance checks in §5 and show me screenshots (desktop + 390px) before committing. Don't deploy the Studio or touch production until I confirm.
