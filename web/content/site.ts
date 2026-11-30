/**
 * Phase 1 content for the landing page.
 *
 * Volunteers: edit the values below, nothing else. Every section that has no
 * real data yet (empty list or `null`) is hidden automatically, so never put
 * placeholder text or invented results in here.
 *
 * Moves to the Sanity `siteSettings` document (and `newsPost`, `sponsor`, …)
 * in Phase 2; the shapes below mirror those schemas so migration is a copy job.
 */

export interface SiteImage {
  /** Path in /public or absolute URL (fallback, JPEG) */
  src: string
  /** Optional responsive sources, e.g. '/a-800.jpg 800w, /a-1280.jpg 1280w' */
  srcset?: string
  /** Optional AVIF sources in the same `srcset` format (smaller files, used where supported) */
  srcsetAvif?: string
  alt: string
  width: number
  height: number
  /** Shown as "Foto: …" */
  credit?: string
}

export interface StandingsRow {
  team: string
  played: number
  won: number
  lost: number
  pointsFor: number
  pointsAgainst: number
  isUs?: boolean
}

export interface HomeGame {
  /** ISO date, e.g. '2027-05-02' */
  date: string
  /** '14:00' */
  kickoff: string
  opponent: string
  venue: string
}

export interface Partner {
  name: string
  url?: string
  logo: SiteImage
}

export interface SocialLink {
  label: string
  url: string
}

export const site = {
  name: 'AFC Gladiators beider Basel',
  // TODO(board): confirm final domain (baselgladiators.ch vs. gladiators.ch)
  url: 'https://baselgladiators.ch',
  contactEmail: 'hello@baselgladiators.ch',
  homeVenue: 'Stadion Rankhof, Basel',

  meta: {
    title: 'AFC Gladiators beider Basel – American Football in der NLA',
    description:
      'Die AFC Gladiators beider Basel spielen American Football in der Nationalliga A – zu Hause im Stadion Rankhof, Basel.',
  },

  hero: {
    overline: 'American Football · Nationalliga A',
    overlineShort: 'American Football · NLA',
    title: ['Football für', 'beide Basel'],
    text: 'Die AFC Gladiators beider Basel spielen in der Nationalliga A – zu Hause im Stadion Rankhof. Komm ins Stadion und feuere uns an.',
    // Files in public/images/hero/, made from the original with macOS `sips`: JPEG 800/1280/1920 px,
    // AVIF only up to 1440 px (sips writes AVIFs wider than ~1440 px that Chrome can't decode).
    // When replacing the photo, check that every AVIF actually displays in the browser.
    // TODO(board): confirm usage rights and the photographer's name for this photo.
    image: {
      src: '/images/hero/hero-1920.jpg',
      srcset: '/images/hero/hero-800.jpg 800w, /images/hero/hero-1280.jpg 1280w, /images/hero/hero-1920.jpg 1920w',
      srcsetAvif:
        '/images/hero/hero-800.avif 800w, /images/hero/hero-1280.avif 1280w, /images/hero/hero-1440.avif 1440w',
      alt: 'Gladiators-Spieler mit der Nummer 2 beim Einlaufen, in der Hand eine violette Rauchfackel',
      width: 1920,
      height: 1219,
    } as SiteImage | null,
  },

  // News comes from Sanity (newsPost). Section, nav item and /news appear automatically
  // at build time once at least one post is published.

  standings: {
    title: 'Tabelle NLA',
    season: 'Saison 2027',
    // Client-supplied NLA 2027 teams, pre-season (all 0). TODO(board): confirm spelling "Langenthal Invaders".
    rows: [
      { team: 'Bern Grizzlies', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Calanda Broncos', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Winterthur Warriors', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Basel Gladiators', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0, isUs: true },
      { team: 'Geneva Seahawks', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'St. Gallen Bears', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Thun Tigers', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Langenthal Invaders', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
    ] as StandingsRow[],
  },

  tickets: {
    label: 'Tickets',
    title: 'Sichere dir jetzt deine Tickets',
    // TODO(board): next home game. While `null`, the off-season text below is shown instead.
    nextHomeGame: null as HomeGame | null,
    // TODO(board): ticket shop URL. The "Zum Ticketshop" button is hidden while `null`.
    ticketShopUrl: null as string | null,
    offSeason: {
      title: 'Heimspiele im Rankhof',
      text: 'Der Spielplan 2027 folgt. Sobald die Heimspiele feststehen, findest du hier Datum, Gegner und den Weg zu den Tickets.',
    },
    // TODO(board): action photo with usage rights (shown with the purple accent once set).
    image: null as SiteImage | null,
  },

  // TODO(board): partner logos + permission to show them. Section hidden while empty.
  partners: [] as Partner[],

  footer: {
    trialTrainingSubject: 'Probetraining',
    partnerSubject: 'Partnerschaft',
    // TODO(board): Instagram / Facebook URLs. "Folge uns" column hidden while empty.
    socialLinks: [] as SocialLink[],
  },
}

/** Labels for the newsPost `category` values (same order as the filter chips). */
export const newsCategoryLabels: Record<'nla' | 'u19' | 'u16' | 'flag' | 'verein', string> = {
  nla: 'NLA',
  u19: 'U19',
  u16: 'U16',
  flag: 'Flag',
  verein: 'Verein',
}

/** UI strings in one place (makes adding @nuxtjs/i18n later easy). */
export const ui = {
  homeLabel: 'Gladiators beider Basel – Startseite',
  mainNav: 'Hauptnavigation',
  menuOpen: 'Menü öffnen',
  menuClose: 'Menü schliessen',
  nav: {
    news: 'News',
    standings: 'Tabelle',
    partners: 'Partner',
    contact: 'Kontakt',
    tickets: 'Tickets',
  },
  hero: { tickets: 'Tickets', standings: 'Zur Tabelle' },
  news: {
    overline: 'Aktuell',
    title: 'News',
    all: 'Alle News',
    allShort: 'Alle',
    readMore: 'Weiterlesen',
    loadMore: 'Weitere News laden',
    filterLabel: 'Nach Team filtern',
    filterAll: 'Alle',
    latest: 'Neuster Artikel',
    moreArticles: 'Weitere Artikel',
    more: 'Weitere News',
    empty: 'In dieser Kategorie gibt es noch keine News.',
    metaTitle: 'News',
    metaDescription: 'Neuigkeiten der AFC Gladiators beider Basel: Spielberichte, Vorschauen und News aus dem Verein.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Seite gibt es nicht (mehr). Vielleicht findest du auf der Startseite, was du suchst.',
    home: 'Zur Startseite',
    errorTitle: 'Etwas ist schiefgelaufen',
  },
  standings: {
    caption: 'Tabelle Nationalliga A',
    team: 'Team',
    played: 'Sp',
    won: 'S',
    lost: 'N',
    pointsFor: 'PF',
    pointsAgainst: 'PA',
    pct: 'Pct',
    playedLong: 'Spiele',
    wonLong: 'Siege',
    lostLong: 'Niederlagen',
    pointsForLong: 'Punkte für',
    pointsAgainstLong: 'Punkte gegen',
    pctLong: 'Siegquote',
    rankLong: 'Rang',
    fullTable: 'Ganze Tabelle',
  },
  tickets: {
    nextHomeGame: 'Nächstes Heimspiel',
    opponent: 'Gegner',
    venue: 'Ort',
    shop: 'Zum Ticketshop',
  },
  partners: { overline: 'Partner', title: 'Unsere Partner', become: 'Partner werden' },
  footer: {
    contact: 'Kontakt',
    play: 'Mitspielen',
    trialTraining: 'Probetraining anfragen',
    follow: 'Folge uns',
    legal: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
  photoCredit: 'Foto',
}
