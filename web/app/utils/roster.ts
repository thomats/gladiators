/**
 * Positions in display/sort order and the unit each belongs to.
 * The unit is derived from the position, never entered. Keep in sync with studio/schemaTypes/player.ts.
 */
export const POSITION_UNITS = {
  QB: 'offense',
  RB: 'offense',
  FB: 'offense',
  WR: 'offense',
  TE: 'offense',
  OL: 'offense',
  DL: 'defense',
  LB: 'defense',
  CB: 'defense',
  S: 'defense',
  K: 'specialTeams',
  P: 'specialTeams',
  LS: 'specialTeams',
} as const

export type Position = keyof typeof POSITION_UNITS
export type Unit = (typeof POSITION_UNITS)[Position]
export const UNITS: Unit[] = ['offense', 'defense', 'specialTeams']

const POSITION_ORDER = Object.keys(POSITION_UNITS) as Position[]

interface RosterPlayer {
  position: Position | null
  number: number | null
}

/** Groups players by unit, each sorted by position order, then by number. Players without a position are left out. */
export function groupByUnit<T extends RosterPlayer>(players: T[]): Record<Unit, T[]> {
  const groups: Record<Unit, T[]> = { offense: [], defense: [], specialTeams: [] }
  for (const p of players) if (p.position) groups[POSITION_UNITS[p.position]].push(p)
  for (const unit of UNITS) {
    groups[unit].sort(
      (a, b) =>
        POSITION_ORDER.indexOf(a.position!) - POSITION_ORDER.indexOf(b.position!)
        || (a.number ?? 100) - (b.number ?? 100),
    )
  }
  return groups
}

/** Staff have one name field: the last word goes on the big line, the rest above it. */
export function splitName(name: string): { first: string; last: string } {
  const parts = name.trim().split(/\s+/)
  const last = parts.pop() ?? ''
  return { first: parts.join(' '), last }
}
