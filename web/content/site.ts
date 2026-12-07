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
  /** Team logo in /public (shown at 26px in the table). Rows without one keep an empty slot. */
  logo?: string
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

/** A supporting organisation's logo in the footer (see `footer.supporters`). */
export interface Supporter {
  name: string
  /** Opens in a new tab; without it the logo is not a link */
  url?: string
  /** White logo in public/, trimmed to its visible edges */
  logo: string
  width: number
  height: number
}

/**
 * Cropped to 3:2 from the original, in public/images/stadium/. AVIF only up to 1200 px:
 * the 1280 px AVIF from `sips` doesn't decode in Chrome (check every AVIF when replacing).
 * TODO(board): confirm usage rights and the photographer's name for this photo.
 * Used on the landing page (Heimspiele) and on /kontakt (Stadion Rankhof).
 */
const rankhofImage: SiteImage = {
  src: '/images/stadium/rankhof-1280.jpg',
  srcset: '/images/stadium/rankhof-800.jpg 800w, /images/stadium/rankhof-1280.jpg 1280w',
  srcsetAvif: '/images/stadium/rankhof-800.avif 800w, /images/stadium/rankhof-1280.avif 1280w',
  alt: 'Haupttribüne des Stadions Rankhof mit dem roten Schriftzug «Rankhof», voll besetzt mit Zuschauern',
  width: 1280,
  height: 853,
}

export const site = {
  name: 'AFC Gladiators beider Basel',
  // TODO(board): confirm final domain (baselgladiators.ch vs. gladiators.ch)
  url: 'https://baselgladiators.ch',
  contactEmail: 'hello@baselgladiators.ch',
  homeVenue: 'Stadion Rankhof, Basel',
  /** Club postal address, one entry per line (Impressum, Datenschutz). */
  postalAddress: ['AFC Gladiators beider Basel', 'c/o Thomas Lipp', 'Schlettstadterstrasse 9', '4055 Basel'],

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
    // Files in public/images/hero/: JPEG 800/1280/1920 px (macOS `sips`) and AVIF in the same sizes,
    // encoded with sharp (libavif) from hero-1920.jpg. Don't make the AVIFs with `sips`: Firefox
    // can't decode them. When replacing the photo, check that every file displays in Firefox and Chrome.
    // TODO(board): confirm usage rights and the photographer's name for this photo.
    image: {
      src: '/images/hero/hero-1920.jpg',
      srcset: '/images/hero/hero-800.jpg 800w, /images/hero/hero-1280.jpg 1280w, /images/hero/hero-1920.jpg 1920w',
      srcsetAvif:
        '/images/hero/hero-800.avif 800w, /images/hero/hero-1280.avif 1280w, /images/hero/hero-1920.avif 1920w',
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
    // Opponent logos supplied by the club (web/public/logo/teams/, trimmed, max 104px).
    // TODO(board): confirm permission to show them.
    rows: [
      { team: 'Bern Grizzlies', logo: '/logo/teams/bern-grizzlies.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Calanda Broncos', logo: '/logo/teams/calanda-broncos.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Winterthur Warriors', logo: '/logo/teams/winterthur-warriors.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Basel Gladiators', logo: '/logo/gladiators-shield.svg', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0, isUs: true },
      { team: 'Geneva Seahawks', logo: '/logo/teams/geneva-seahawks.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'St. Gallen Bears', logo: '/logo/teams/st-gallen-bears.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Thun Tigers', logo: '/logo/teams/thun-tigers.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
      { team: 'Langenthal Invaders', logo: '/logo/teams/langenthal-invaders.png', played: 0, won: 0, lost: 0, pointsFor: 0, pointsAgainst: 0 },
    ] as StandingsRow[],
  },

  tickets: {
    label: 'Tickets',
    title: 'Sichere dir jetzt deine Tickets',
    // TODO(board): next home game. While `null`, the off-season text below is shown instead.
    nextHomeGame: null as HomeGame | null,
    // Used by every ticket link (header, hero, Heimspiele section); they fall back to /#tickets when null.
    ticketShopUrl: 'https://eventfrog.ch/de/events/ch/american-football.html?searchTerm=basel+gladiators' as string | null,
    offSeason: {
      title: 'Heimspiele im Rankhof',
      text: 'Der Spielplan 2027 folgt. Sobald die Heimspiele feststehen, findest du hier Datum, Gegner und den Weg zu den Tickets.',
    },
    image: rankhofImage as SiteImage | null,
  },

  // TODO(board): partner logos + permission to show them. Section hidden while empty.
  partners: [] as Partner[],

  // /kontakt (design-handoff.md §5). Optional entries (null) are hidden until they are filled in.
  contact: {
    intro:
      'Fragen zum Verein, zum Probetraining oder zu einer Partnerschaft? Schreib uns – wir leiten deine Nachricht an die richtige Person weiter.',
    // Every topic is one mailto link to contactEmail with this subject (until the club has dedicated addresses).
    topics: [
      {
        label: 'Mitspielen',
        title: 'Probetraining',
        text: 'Du willst Football spielen? Frag ein Probetraining an – für NLA, U19, U16 oder Flag.',
        subject: 'Probetraining',
      },
      {
        label: 'Partner',
        title: 'Sponsoring',
        text: 'Du möchtest die Gladiators als Partner unterstützen? Wir zeigen dir die Möglichkeiten.',
        subject: 'Partnerschaft',
      },
      {
        label: 'Medien',
        title: 'Presse & Medien',
        text: 'Anfragen für Interviews, Akkreditierungen und Bildmaterial.',
        subject: 'Medienanfrage',
      },
      {
        label: 'Verein',
        title: 'Allgemeines',
        text: 'Alles andere rund um den Verein, die Mitgliedschaft und Helfereinsätze.',
        subject: 'Anfrage',
      },
    ],
    // Moves to Sanity `siteSettings.trainingInfo` in Phase 2, so the season can change without code.
    training: {
      season: 'Winter · bis 28.03.2027',
      // TODO(board): this note still needs the club's OK.
      note: 'Komm vorbei und schau dir ein Training an – melde dich vorher kurz, damit wir dich erwarten.',
      days: 'Dienstag & Freitag',
      time: '20:30–22:00',
      place: 'Kunstrasen St. Jakob',
      mapUrl: 'https://www.openstreetmap.org/search?query=Kunstrasen%20St.%20Jakob%20Basel',
    } as {
      season: string
      note: string | null
      days: string
      time: string
      place: string
      mapUrl: string | null
    } | null,
    stadium: {
      name: 'Stadion Rankhof',
      // TODO(board): confirm the address (Staatskalender says 405, another source says 351).
      address: 'Grenzacherstrasse 405, 4058 Basel' as string | null,
      // TODO(board): public transport (tram/bus line and stop). Row hidden while null.
      directions: null as string | null,
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stadion+Rankhof+Basel',
      image: rankhofImage as SiteImage | null,
    },
  },

  footer: {
    trialTrainingSubject: 'Probetraining',
    partnerSubject: 'Partnerschaft',
    // TODO(board): Instagram / Facebook URLs. "Folge uns" column hidden while empty.
    socialLinks: [] as SocialLink[],
    // "Rechtliches" column (Impressum, Datenschutz). CLAUDE.md requires both pages to be reachable
    // from every page, so keep this true. (The local dev server always shows it.)
    showLegalLinks: true,
    // "Mitglied von": logos of umbrella organisations in the footer, between the shield and the link columns.
    // White versions (the footer is purple), trimmed without empty borders. Wide logos are shown a bit
    // lower than square ones so all look about equally big. `url` is optional (no link without it).
    supporters: [
      {
        name: 'Swiss American Football',
        url: 'https://www.safv.ch',
        logo: '/logo/partners/swiss-american-football.png',
        width: 470,
        height: 220,
      },
      {
        name: 'Swiss Olympic',
        url: 'https://www.swissolympic.ch',
        logo: '/logo/partners/swiss-olympic.svg',
        width: 1758,
        height: 761,
      },
      {
        name: 'J+S – Jugend+Sport',
        url: 'https://www.jugendundsport.ch',
        logo: '/logo/partners/jugend-und-sport.png',
        width: 300,
        height: 306,
      },
    ] as Supporter[],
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
    teams: 'Teams',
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
    overline: 'Fehler 404',
    title: 'Fumble!',
    lead: 'Diese Seite ist uns aus den Händen gerutscht.',
    text: 'Die Seite, die du suchst, gibt es nicht (mehr) oder sie hat sich verlaufen. Kein Problem: Wir bringen dich zurück aufs Feld.',
    home: 'Zur Startseite',
    contact: 'Kontakt',
    /** Browser tab title for a 404 */
    metaTitle: 'Seite nicht gefunden',
    // Any other error (e.g. 500)
    errorOverline: 'Fehler',
    errorTitle: 'Flagge auf dem Feld!',
    errorLead: 'Da ist etwas schiefgelaufen.',
    errorText: 'Versuch es in einem Moment noch einmal. Wenn der Fehler bleibt, schreib uns.',
    errorMetaTitle: 'Etwas ist schiefgelaufen',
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
    tbd: 'TBD',
  },
  partners: { overline: 'Partner', title: 'Unsere Partner', become: 'Partner werden' },
  contact: {
    overline: 'Kontakt',
    title: 'Schreib uns',
    topicsLabel: 'Anliegen',
    writeUs: 'E-Mail schreiben',
    trainingTitle: 'Training',
    trialTraining: 'Probetraining anfragen',
    days: 'Tage',
    time: 'Zeit',
    place: 'Ort',
    openMap: 'Karte öffnen',
    homeGames: 'Heimspiele',
    stadiumLabel: 'Stadion',
    address: 'Adresse',
    directions: 'Anreise',
    googleMaps: 'Google Maps',
    newTab: '(öffnet in neuem Tab)',
    metaTitle: 'Kontakt',
    metaDescription:
      'Kontakt zu den AFC Gladiators beider Basel: Probetraining, Training, Partnerschaften, Medienanfragen und Heimspiele im Stadion Rankhof.',
  },

  footer: {
    nav: 'Navigation',
    play: 'Mitspielen',
    trialTraining: 'Probetraining anfragen',
    follow: 'Folge uns',
    legal: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    supporters: 'Mitglied von',
    newTab: '(öffnet in neuem Tab)',
  },
  teams: {
    switcher: 'Teams',
    season: 'Saison',
    groups: {
      offense: 'Offense',
      defense: 'Defense',
      specialTeams: 'Special Teams',
      staff: 'Coaches & Staff',
    },
    players: (n: number) => `${n} Spieler`,
    people: (n: number) => (n === 1 ? '1 Person' : `${n} Personen`),
    rosterComing: (year?: string | null) =>
      year ? `Der Kader für die Saison ${year} folgt.` : 'Der Kader folgt.',
    portrait: (name: string) => `Porträt von ${name}`,
    number: 'Nummer',
    metaDescription: (team: string) => `Kader und Staff der ${team} der AFC Gladiators beider Basel.`,
  },
  photoCredit: 'Foto',
  // Label on the dark photo placeholders (team photo, player cards)
  photoComingSoon: 'Foto folgt',
  teamPhotoComingSoon: 'Teamfoto folgt',
}
