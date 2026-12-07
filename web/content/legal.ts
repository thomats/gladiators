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
      paragraphs: ['Verein mit Sitz in Basel'],
    },
    {
      heading: 'Kontakt',
      paragraphs: [`E-Mail: ${site.contactEmail}`],
    },
  ],
}

export const datenschutz: LegalPage = {
  title: 'Datenschutz',
  description: 'Datenschutzerklärung der AFC Gladiators beider Basel.',
  // Draft based on how the website actually works (checked in the built site: only our own server
  // and cdn.sanity.io are contacted, no cookies). Update it whenever the site starts using new
  // third-party services (analytics, embeds, contact form…).
  sections: [
    {
      paragraphs: [
        'Diese Datenschutzerklärung erklärt, welche Personendaten beim Besuch dieser Website bearbeitet werden. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG).',
        'Kurz zusammengefasst: Die Website setzt keine Cookies, verwendet keine Analyse-, Tracking- oder Werbedienste und hat kein Kontaktformular.',
      ],
    },
    {
      heading: 'Verantwortliche Stelle',
      address: site.postalAddress,
      paragraphs: [`E-Mail: ${site.contactEmail}`, 'Für Fragen zum Datenschutz erreichen Sie uns unter dieser Adresse.'],
    },
    {
      heading: 'Hosting und Server-Logfiles',
      paragraphs: [
        'Die Website wird von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, bereitgestellt. Vercel bearbeitet die Daten in unserem Auftrag.',
        'Beim Aufruf einer Seite bearbeitet Vercel technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, Browser und Betriebssystem sowie die zuvor besuchte Seite. Diese Daten werden benötigt, um die Website auszuliefern und vor Missbrauch zu schützen. Wir werten sie nicht aus und führen sie nicht mit anderen Daten zusammen; wir sehen sie nur ein, wenn dies zur Behebung technischer Fehler nötig ist.',
        'Vercel betreibt ein weltweites Servernetz. Anfragen aus der Schweiz werden in der Regel über einen Server in Europa beantwortet, können aber auch in den USA bearbeitet werden. Vercel ist unter dem Swiss-U.S. Data Privacy Framework zertifiziert (www.dataprivacyframework.gov/list). Gemäss dem Entscheid des Bundesrates vom 14. August 2024 gewährleisten zertifizierte US-Unternehmen ein angemessenes Datenschutzniveau. Ergänzend hat Vercel die Standardvertragsklauseln der EU-Kommission vereinbart. Weitere Informationen: https://vercel.com/legal/privacy-policy',
      ],
    },
    {
      heading: 'Bilder und Logos',
      paragraphs: [
        'Fotos und Logos, zum Beispiel Team- und Spielerfotos, Bilder in News und Logos unserer Partner, werden direkt vom Bildserver unseres Redaktionssystems Sanity (Sanity AS, Norwegen) geladen. Dabei erhält Sanity wie bei jedem Seitenaufruf Ihre IP-Adresse und technische Angaben zu Ihrem Browser. Sanity setzt dabei keine Cookies. Norwegen gewährleistet nach Einschätzung des Bundesrats einen angemessenen Datenschutz.',
      ],
    },
    {
      heading: 'Cookies und Tracking',
      paragraphs: [
        'Die Website setzt keine Cookies und verwendet keine Analyse-, Tracking- oder Werbedienste.',
        'Ihr Browser speichert während des Besuchs nur die Scrollposition der zuletzt besuchten Seiten, damit die Zurück-Taste an die richtige Stelle springt. Diese Angabe verlässt Ihren Browser nicht und wird beim Schliessen des Tabs gelöscht.',
      ],
    },
    {
      heading: 'Schriftarten',
      paragraphs: [
        'Alle Schriften sind auf unserem eigenen Server gespeichert und werden von dort geladen. Es werden keine Daten an Google oder andere Schriftanbieter übermittelt.',
      ],
    },
    {
      heading: 'Externe Links',
      paragraphs: [
        'Die Website bettet keine Inhalte von Dritten ein, also keine Karten, Videos oder Social-Media-Beiträge. Links zu Google Maps, zu Websites unserer Partner oder zu sozialen Netzwerken öffnen die jeweilige Seite erst, wenn Sie darauf klicken. Ab dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.',
      ],
    },
    {
      heading: 'Kontakt per E-Mail',
      paragraphs: [
        'Die E-Mail-Links auf der Website öffnen Ihr eigenes E-Mail-Programm. Wenn Sie uns schreiben, bearbeiten wir Ihre Angaben (Name, E-Mail-Adresse, Inhalt der Nachricht) nur, um Ihre Anfrage zu beantworten. Wir geben sie nicht an Dritte weiter und löschen sie, wenn sie nicht mehr benötigt werden.',
      ],
    },
    {
      heading: 'Spieler und Staff',
      paragraphs: [
        'Auf den Teamseiten zeigen wir Namen, Rückennummern, Positionen und Fotos von Spielerinnen, Spielern und Staff. Bei Minderjährigen veröffentlichen wir Foto und vollständigen Namen nur mit Einwilligung der Erziehungsberechtigten. Wer nicht mehr auf der Website erscheinen möchte, kann sich jederzeit bei uns melden; wir entfernen die Angaben dann umgehend.',
      ],
    },
    {
      heading: 'Ihre Rechte',
      paragraphs: [
        `Sie können jederzeit Auskunft darüber verlangen, ob und welche Personendaten wir über Sie bearbeiten, und deren Berichtigung oder Löschung verlangen. Schreiben Sie dazu an ${site.contactEmail}.`,
        'Sind Sie mit unserer Antwort nicht einverstanden, können Sie sich an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden: www.edoeb.admin.ch.',
      ],
    },
    {
      heading: 'Änderungen',
      paragraphs: [
        'Wir passen diese Datenschutzerklärung an, wenn sich die Website ändert. Es gilt die jeweils aktuelle Fassung.',
        'Stand: Dezember 2026',
      ],
    },
  ],
}
