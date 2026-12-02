/**
 * Fills the `development` dataset with FAKE sponsors and the "Partner-Seite" singleton for
 * testing /partner. Never touches `production`.
 *
 *   npx sanity exec scripts/seed-partners-development.ts --with-user-token
 *
 * Options (environment variables):
 * - SEED_WITHOUT_SPONSORS=1: only the singleton, no sponsors (the state at launch).
 * - SEED_IMAGE_DIR=/path: may contain partner-photo.jpg (game-day photo for the singleton),
 *   logo-raster.png (one PNG logo, to test raster logos) and dossier.pdf (test dossier).
 *   Missing files are skipped.
 *
 * Existing sponsors and the singleton in `development` are replaced on every run.
 * Logos are simple generated SVGs, including a very wide and a very tall one to test that logos
 * are never cropped. One sponsor is hidden (showOnWebsite: false) and must never reach the build.
 */
import {createReadStream, existsSync} from 'node:fs'
import {join} from 'node:path'
import {getCliClient} from 'sanity/cli'
import {partnerPageContent} from './partner-page-content'

const DATASET = 'development'
const client = getCliClient({apiVersion: '2026-11-30'}).withConfig({dataset: DATASET})
if (client.config().dataset !== DATASET) throw new Error('Refusing to seed anything but "development"')

const imageDir = process.env.SEED_IMAGE_DIR
const withoutSponsors = process.env.SEED_WITHOUT_SPONSORS === '1'

type Shape = 'normal' | 'wide' | 'tall'
type Seed = {
  n: number
  tier: 'hauptsponsor' | 'gold' | 'silber' | 'bronze' | 'weitere'
  shape?: Shape
  /** Local PNG from SEED_IMAGE_DIR instead of a generated SVG (falls back to the SVG if missing) */
  raster?: string
  /** No logo at all (only allowed for "weitere"): the tile shows the name */
  noLogo?: boolean
  url?: boolean
  show?: boolean
  name?: string
  description?: string
}

const SPONSORS: Seed[] = [
  {
    n: 1,
    tier: 'hauptsponsor',
    url: true,
    description: 'Testtext: Ein bis zwei Sätze zum Hauptsponsor und zur Zusammenarbeit. Wird durch echten Text ersetzt.',
  },
  {n: 2, tier: 'gold', url: true},
  {n: 3, tier: 'gold', shape: 'tall', url: true},
  {n: 4, tier: 'gold'}, // no website: tile is not a link
  {n: 5, tier: 'silber', shape: 'wide', url: true},
  {n: 6, tier: 'silber', url: true},
  {n: 7, tier: 'silber', url: true},
  {n: 8, tier: 'silber', url: true},
  {n: 9, tier: 'bronze', raster: 'logo-raster.png', url: true},
  {n: 10, tier: 'bronze', url: true},
  {n: 11, tier: 'bronze', url: true},
  {n: 12, tier: 'bronze', shape: 'wide', url: true},
  {n: 13, tier: 'bronze', shape: 'tall', url: true},
  {n: 14, tier: 'bronze', url: true},
  // Weitere Partner (funding bodies, associations): two with logo, one name-only.
  {n: 16, tier: 'weitere', url: true, name: 'Test Förderstelle 16'},
  {n: 17, tier: 'weitere', url: true, name: 'Test Verband 17'},
  {n: 18, tier: 'weitere', noLogo: true, name: 'Test Sportfonds ohne Logo 18'},
  // Hidden: name and logo must never appear in the build.
  {n: 15, tier: 'gold', url: true, show: false, name: 'Test Partner Versteckt'},
]

const COLORS = ['#4C2A8A', '#231F20', '#6B6B6B', '#1F5F8B', '#8B3A1F']

/** A plain placeholder logo: a mark and the name, transparent background. */
function logoSvg(label: string, shape: Shape, n: number): string {
  const color = COLORS[n % COLORS.length]
  if (shape === 'wide') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="120" viewBox="0 0 1200 120">
  <rect x="0" y="20" width="80" height="80" rx="8" fill="${color}"/>
  <text x="110" y="82" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="${color}" letter-spacing="6">${label.toUpperCase()} · SEHR BREIT</text>
</svg>`
  }
  if (shape === 'tall') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="600" viewBox="0 0 200 600">
  <circle cx="100" cy="100" r="80" fill="${color}"/>
  <rect x="60" y="210" width="80" height="300" rx="8" fill="${color}" opacity="0.6"/>
  <text x="100" y="570" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="${color}">HOCH ${n}</text>
</svg>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200">
  <path d="M20 40 L100 20 L180 40 L160 160 L100 180 L40 160 Z" fill="${color}"/>
  <text x="210" y="95" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="700" fill="${color}">TEST</text>
  <text x="210" y="148" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="400" fill="${color}">PARTNER ${String(n).padStart(2, '0')}</text>
</svg>`
}

async function uploadImage(body: Buffer | NodeJS.ReadableStream, filename: string) {
  const asset = await client.assets.upload('image', body, {filename})
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
}

function localFile(file: string) {
  return imageDir && existsSync(join(imageDir, file)) ? join(imageDir, file) : null
}

async function main() {
  console.log(`Seeding dataset "${client.config().dataset}"${withoutSponsors ? ' (without sponsors)' : ''}`)

  const old = await client.fetch<string[]>(`*[_type == "sponsor" || _id in ["partnerPage", "drafts.partnerPage"]]._id`)
  if (old.length) {
    const tx = client.transaction()
    old.forEach((id) => tx.delete(id))
    await tx.commit()
    console.log(`Deleted ${old.length} old documents`)
  }
  const orphans = await client.fetch<string[]>(
    `*[_type == "sanity.imageAsset" && count(*[references(^._id)]) == 0]._id`,
  )
  if (orphans.length) {
    const tx = client.transaction()
    orphans.forEach((id) => tx.delete(id))
    await tx.commit()
    console.log(`Deleted ${orphans.length} unused images`)
  }

  const photoFile = localFile('partner-photo.jpg')
  const photo = photoFile ? await uploadImage(createReadStream(photoFile), 'partner-photo.jpg') : undefined
  const dossierFile = localFile('dossier.pdf')
  const dossier = dossierFile
    ? await client.assets.upload('file', createReadStream(dossierFile), {filename: 'Test-Dossier.pdf'})
    : undefined
  await client.create({
    ...partnerPageContent,
    ...(photo && {photo: {...photo, alt: 'Testbild: Platzhalter für das Spieltag-Foto'}}),
    ...(dossier && {dossier: {_type: 'file', asset: {_type: 'reference', _ref: dossier._id}}}),
  })

  if (withoutSponsors) {
    console.log('Created the Partner-Seite singleton, no sponsors')
    return
  }

  for (const s of SPONSORS) {
    const name = s.name ?? `Test Partner ${String(s.n).padStart(2, '0')}`
    const rasterFile = s.raster ? localFile(s.raster) : null
    const logo = s.noLogo
      ? undefined
      : rasterFile
        ? await uploadImage(createReadStream(rasterFile), s.raster!)
        : await uploadImage(Buffer.from(logoSvg(s.show === false ? 'Versteckt' : name, s.shape ?? 'normal', s.n)), `logo-${s.n}.svg`)
    await client.create({
      _type: 'sponsor',
      name,
      tier: s.tier,
      ...(logo && {logo}),
      ...(s.url && {url: `https://example.com/partner-${s.n}`}),
      ...(s.description && {description: s.description}),
      order: s.n,
      showOnWebsite: s.show ?? true,
    })
  }
  console.log(`Created the Partner-Seite singleton and ${SPONSORS.length} sponsors`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
