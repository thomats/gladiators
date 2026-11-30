/** '2026-11-29' or full ISO → '29.11.2026' (Swiss format, no timezone shift for date-only values). */
export function formatDate(iso: string): string {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (dateOnly) return `${dateOnly[3]}.${dateOnly[2]}.${dateOnly[1]}`
  return new Date(iso).toLocaleDateString('de-CH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Europe/Zurich',
  })
}

/** Winning percentage in American notation (.750); '–' before the first game. */
export function formatPct(won: number, played: number, ties = 0): string {
  if (played === 0) return '–'
  const pct = (won + ties / 2) / played
  return pct === 1 ? '1.000' : pct.toFixed(3).replace(/^0/, '')
}
