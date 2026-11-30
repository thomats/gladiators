# Design update 2 (30.11.2026)

What changed in the design since the first handoff. `design-handoff.md` and `sanity-setup.md` in this package replace the old versions; `design/` now also contains `Contact.dc.html` and `ContactMobile.dc.html`.

Design canvas: https://claude.ai/artifact/HXUg21vUHwxo8JCYj6eocF

## Changes

1. **New base purple `#4C2A8A`** (was `#532C6D`). Update the token everywhere: Tailwind/CSS variables, `CLAUDE.md` colour table, OG image if it uses the purple. **Do not touch the logo SVGs.** Contrast: white on purple ≈ 10.7:1, purple on lilac ≈ 8.9:1 (both fine). Purple on black still fails: keep the rule.
2. **Footer is black** (`#231F20`). Probably already done in code; check it.
3. **New page `/kontakt`**, see `design-handoff.md` §5 "Kontakt". Topics as open columns (no boxes), the dark Training panel, the Stadion Rankhof section, no form, no map embed.
4. **Nav "Kontakt" → `/kontakt`** (was the footer anchor). Footer "Kontakt" column stays.
5. **Training info** lives in one place: `web/content/site.ts` now, later Sanity `siteSettings.trainingInfo` (structured object, see `sanity-setup.md`).

## Content to use

- Training (winter, until 28.03.2027): Dienstag & Freitag, 20:30–22:00, Kunstrasen St. Jakob.
- Stadium: Grenzacherstrasse 405, 4058 Basel (from the canton's Staatskalender; another source says 351, so the club should confirm).
- Hide until provided: directions (ÖV), club postal address, stadium photo.
- Waiting for the club's OK: the note "melde dich vorher kurz, damit wir dich erwarten".

## Prompt

> Read HANDOFF-UPDATE-2.md, then the updated design-handoff.md and sanity-setup.md. Apply the new purple #4C2A8A everywhere (not the logo SVGs), check the footer is black, build /kontakt from design/Contact.dc.html and design/ContactMobile.dc.html, and point the Kontakt nav item to /kontakt. Keep all content in web/content/site.ts, training info as one structured object. Run the type check, the build and Lighthouse on /kontakt (mobile + desktop), then show me screenshots before committing.
