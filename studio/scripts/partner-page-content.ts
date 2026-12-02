/**
 * Real copy for the "Partner-Seite" singleton (PARTNER-HANDOFF.md §4). Used by the development
 * seed and, once confirmed, to create the document in production. Benefits from the club's
 * sponsoring dossier 2027 ("Warum Sponsoring bei uns?").
 */
export const partnerPageContent = {
  _id: 'partnerPage',
  _type: 'partnerPage',
  intro: 'Unsere Partner machen Football in Basel möglich. Danke für eure Unterstützung!',
  becomePartnerText:
    'Mit deinem Unternehmen Football in Basel stärken – vom Fanionteam bis zum Nachwuchs. Wir stellen gemeinsam ein passendes Paket zusammen.',
  benefits: [
    {
      _key: 'lokal',
      _type: 'benefit',
      title: 'Lokal sichtbar',
      text: 'Dein Name bei jedem Heimspiel, online und auf dem Feld – mitten in Basel und der Region.',
    },
    {
      _key: 'fans',
      _type: 'benefit',
      title: 'Junge, treue Fans',
      text: 'Football zieht ein junges Publikum an, das zu seinem Team hält, Saison für Saison.',
    },
    {
      _key: 'wirkung',
      _type: 'benefit',
      title: 'Echte Wirkung',
      text: 'Dein Beitrag geht nicht in Verwaltung, sondern direkt auf den Platz.',
    },
  ],
  contactEmail: 'sponsors@baselgladiators.ch',
}
