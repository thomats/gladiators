/**
 * Fills the `development` dataset with FAKE teams, players and staff for testing the team pages.
 * Never touches `production`.
 *
 *   SEED_IMAGE_DIR=/path/to/jpgs npx sanity exec scripts/seed-development.ts --with-user-token
 *
 * SEED_IMAGE_DIR (optional) must contain portrait-01.jpg … portrait-30.jpg (4:5) and team.jpg (16:9);
 * without it, everyone is seeded without a photo. Existing team/player/staff/season documents in
 * `development` are deleted first, so the script can be run again.
 *
 * Everyone has a placeholder portrait except minors without consent (they never have a photo).
 *
 * Two documents deliberately contain data that must never reach the website, to test the queries:
 * a hidden player (showOnWebsite: false) and a minor without consent whose last name and photo were
 * written straight through the API (the Studio would refuse to publish this).
 */
import {createReadStream, existsSync} from 'node:fs'
import {join} from 'node:path'
import {getCliClient} from 'sanity/cli'

const DATASET = 'development'
const client = getCliClient({apiVersion: '2026-11-30'}).withConfig({dataset: DATASET})
if (client.config().dataset !== DATASET) throw new Error('Refusing to seed anything but "development"')

const imageDir = process.env.SEED_IMAGE_DIR
let portraitCounter = 0

async function upload(file: string) {
  if (!imageDir || !existsSync(join(imageDir, file))) return undefined
  const asset = await client.assets.upload('image', createReadStream(join(imageDir, file)), {filename: file})
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
}
/** Each call uses a new portrait, so every person has a unique asset id. */
const nextPortrait = () => upload(`portrait-${String(++portraitCounter).padStart(2, '0')}.jpg`)
const ref = (id: string) => ({_type: 'reference', _ref: id})

type P = {
  num: number
  pos: string
  photo?: boolean
  minor?: boolean
  consent?: boolean
  initial?: string
  show?: boolean
  lastName?: string
}

async function main() {
  console.log(`Seeding dataset "${client.config().dataset}"`)

  const old = await client.fetch<string[]>(`*[_type in ["team","player","staff","season"]]._id`)
  if (old.length) {
    const tx = client.transaction()
    old.forEach((id) => tx.delete(id))
    await tx.commit()
    console.log(`Deleted ${old.length} old documents`)
  }
  // Images no longer used by anything (e.g. from an earlier seed run).
  const orphans = await client.fetch<string[]>(
    `*[_type == "sanity.imageAsset" && count(*[references(^._id)]) == 0]._id`,
  )
  if (orphans.length) {
    const tx = client.transaction()
    orphans.forEach((id) => tx.delete(id))
    await tx.commit()
    console.log(`Deleted ${orphans.length} unused images`)
  }

  const season = await client.create({_type: 'season', year: 2027, label: '2027'})

  const teamPhoto = await upload('team.jpg')
  const teams = {
    nla: await client.create({
      _type: 'team',
      name: 'Herren NLA',
      slug: {_type: 'slug', current: 'nla'},
      shortName: 'NLA',
      league: 'Nationalliga A',
      season: ref(season._id),
      description: 'Testtext: Einleitung für das Team. Wird später durch einen echten Satz ersetzt.',
      ...(teamPhoto && {teamPhoto: {...teamPhoto, alt: 'Testbild: Platzhalter für das Teamfoto'}}),
      order: 1,
      showOnWebsite: true,
    }),
    u19: await client.create({
      _type: 'team',
      name: 'Junioren U19',
      slug: {_type: 'slug', current: 'u19'},
      shortName: 'U19',
      league: 'Testliga U19',
      season: ref(season._id),
      description: 'Testtext: Einleitung für die U19.',
      ...(teamPhoto && {teamPhoto: {...teamPhoto, alt: 'Testbild: Platzhalter für das Teamfoto'}}),
      order: 2,
      showOnWebsite: true,
    }),
    u16: await client.create({
      _type: 'team',
      name: 'Junioren U16',
      slug: {_type: 'slug', current: 'u16'},
      shortName: 'U16',
      league: 'Testliga U16',
      season: ref(season._id),
      description: 'Testtext: Einleitung für die U16.',
      ...(teamPhoto && {teamPhoto: {...teamPhoto, alt: 'Testbild: Platzhalter für das Teamfoto'}}),
      order: 3,
      showOnWebsite: true,
    }),
  }

  const rosters: Record<keyof typeof teams, P[]> = {
    nla: [
      {num: 12, pos: 'QB', photo: true},
      {num: 22, pos: 'RB', photo: true},
      {num: 44, pos: 'FB', photo: true},
      {num: 1, pos: 'WR', photo: true},
      {num: 11, pos: 'WR', photo: true},
      {num: 81, pos: 'WR', photo: true},
      {num: 88, pos: 'TE', photo: true},
      {num: 55, pos: 'OL', photo: true},
      {num: 60, pos: 'OL', photo: true},
      {num: 71, pos: 'OL', photo: true},
      {num: 90, pos: 'DL', photo: true},
      {num: 95, pos: 'DL', photo: true},
      {num: 50, pos: 'LB', photo: true},
      {num: 52, pos: 'LB', photo: true},
      {num: 21, pos: 'CB', photo: true},
      {num: 24, pos: 'CB', photo: true},
      {num: 31, pos: 'S', photo: true},
      {num: 3, pos: 'K', photo: true},
      {num: 4, pos: 'P', photo: true},
      {num: 47, pos: 'LS', photo: true},
      // Hidden: must never appear in the build.
      {num: 77, pos: 'OL', photo: true, show: false, lastName: 'Versteckt'},
    ],
    u19: [
      {num: 7, pos: 'QB', minor: true, initial: 'S'},
      {num: 80, pos: 'WR', minor: true, initial: 'T'},
      {num: 33, pos: 'LB', minor: true, consent: true, photo: true},
      {num: 99, pos: 'DL', photo: true},
    ],
    u16: [
      {num: 5, pos: 'RB', minor: true, initial: 'K'},
      // Bypasses Studio validation on purpose: last name and photo must still never be rendered.
      {num: 9, pos: 'CB', minor: true, initial: 'G', photo: true, lastName: 'Geheimname'},
      // Hidden minor.
      {num: 13, pos: 'S', minor: true, initial: 'H', show: false},
    ],
  }

  let n = 0
  for (const [key, roster] of Object.entries(rosters) as [keyof typeof teams, P[]][]) {
    for (const p of roster) {
      n++
      const restricted = p.minor && !p.consent
      const photo = p.photo ? await nextPortrait() : undefined
      await client.create({
        _type: 'player',
        firstName: 'Test',
        ...(restricted ? {lastInitial: p.initial} : {}),
        ...(p.lastName || !restricted ? {lastName: p.lastName ?? `Spieler ${String(n).padStart(2, '0')}`} : {}),
        number: p.num,
        position: p.pos,
        team: ref(teams[key]._id),
        ...(photo && {photo}),
        isMinor: Boolean(p.minor),
        consentPhotoAndName: Boolean(p.consent),
        showOnWebsite: p.show ?? true,
      })
    }
  }

  const staff: {name: string; role: string; team: keyof typeof teams; order: number; photo?: boolean; show?: boolean}[] = [
    {name: 'Test Coach 01', role: 'Head Coach', team: 'nla', order: 1, photo: true},
    {name: 'Test Coach 02', role: 'Offensive Coordinator', team: 'nla', order: 2, photo: true},
    {name: 'Test Coach 03', role: 'Defensive Coordinator', team: 'nla', order: 3, photo: true},
    {name: 'Test Staffversteckt', role: 'Teammanager', team: 'nla', order: 4, photo: true, show: false},
    {name: 'Test Coach 04', role: 'Head Coach', team: 'u19', order: 1, photo: true},
  ]
  for (const s of staff) {
    const photo = s.photo ? await nextPortrait() : undefined
    await client.create({
      _type: 'staff',
      name: s.name,
      role: s.role,
      team: ref(teams[s.team]._id),
      ...(photo && {photo}),
      order: s.order,
      showOnWebsite: s.show ?? true,
    })
  }

  console.log(`Created 1 season, 3 teams, ${n} players, ${staff.length} staff (${portraitCounter} portraits)`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
