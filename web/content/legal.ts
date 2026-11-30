/**
 * Impressum and Datenschutz. TODO(board): replace every `todo` with the final,
 * legally reviewed text. Entries with `todo` are rendered as visible placeholders.
 */

import { site } from './site'

export interface LegalSection {
  heading?: string
  /** Rendered as one address block, one entry per line */
  address?: string[]
  paragraphs?: string[]
  /** Visible placeholder for text the board still has to supply */
  todo?: string
}

export interface LegalPage {
  title: string
  description: string
  sections: LegalSection[]
}

export const impressum: LegalPage = {
  title: 'Impressum',
  description: 'Impressum der AFC Gladiators beider Basel.',
  sections: [
    {
      heading: 'Verantwortlich für den Inhalt',
      address: site.postalAddress,
    },
    {
      heading: 'Kontakt',
      paragraphs: ['E-Mail: hello@baselgladiators.ch'],
    },
    {
      heading: 'Vertretungsberechtigte Personen',
      todo: 'Namen und Funktion (z. B. Präsident/in) gemäss Vereinsvorstand',
    },
    {
      heading: 'Handelsregister / UID',
      todo: 'Falls vorhanden: UID-Nummer des Vereins, sonst Abschnitt entfernen',
    },
    {
      heading: 'Haftungsausschluss',
      todo: 'Text vom Vorstand',
    },
    {
      heading: 'Bildrechte',
      todo: 'Text vom Vorstand (Fotografinnen und Fotografen, Logos der Partner)',
    },
  ],
}

export const datenschutz: LegalPage = {
  title: 'Datenschutz',
  description: 'Datenschutzerklärung der AFC Gladiators beider Basel.',
  sections: [
    {
      todo: 'Vollständige Datenschutzerklärung nach revDSG vom Vorstand. Die Stichworte unten beschreiben, wie die Website technisch funktioniert, und dienen als Grundlage.',
    },
    {
      heading: 'Verantwortliche Stelle',
      address: site.postalAddress,
      paragraphs: [`E-Mail: ${site.contactEmail}`],
      todo: 'Kontakt für Datenschutzfragen (falls nicht die allgemeine Adresse)',
    },
    {
      heading: 'Hosting und Server-Logfiles',
      todo: 'Hosting-Anbieter (Vercel/Netlify), Serverstandort, welche Logdaten gespeichert werden',
    },
    {
      heading: 'Cookies und Tracking',
      todo: 'Text vom Vorstand. Technischer Stand: Die Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Tools.',
    },
    {
      heading: 'Schriftarten',
      todo: 'Text vom Vorstand. Technischer Stand: Alle Schriften werden von unserem eigenen Server geladen, es werden keine Daten an Google übermittelt.',
    },
    {
      heading: 'Kontakt per E-Mail',
      todo: 'Wie E-Mails an hello@baselgladiators.ch bearbeitet und aufbewahrt werden',
    },
    {
      heading: 'Ihre Rechte',
      todo: 'Auskunft, Berichtigung, Löschung; Kontaktadresse',
    },
  ],
}
