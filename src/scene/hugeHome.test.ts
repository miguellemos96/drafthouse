// A home far bigger than a real one must not freeze the tab (#333): a saved home isn't checked against the import limits.
import { describe, expect, it } from 'vitest'
import { findClashes } from '../model/clashes.ts'
import { newHome } from '../model/home.ts'
import type { Item } from '../model/item.ts'
import { windowLights } from '../model/lighting.ts'
import type { Opening } from '../model/openings.ts'
import type { Plan, Room } from '../model/plan.ts'
import { IMPORT_LIMITS, importFile } from '../model/saveFile.ts'
import { buildHome } from './home.ts'

/** Far above what each step takes (under 0.5 s) and far below what it took before (2 s to over a minute). */
const BUDGET_MS = 2000

const times = <T>(n: number, make: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(i))

const ROOMS = 100
const CORNERS = 100
// Round rooms on a 10 × 10 grid, 20 m apart, so no two share a wall: 10,000 walls.
const centre = (i: number) => ({ x: (i % 10) * 2000, y: Math.floor(i / 10) * 2000 })
const rooms = times(ROOMS, (i): Room => ({
  id: `room-${i}`,
  name: 'Room',
  height: 250,
  corners: times(CORNERS, (c) => ({ x: centre(i).x + 500 * Math.cos((2 * Math.PI * c) / CORNERS), y: centre(i).y + 500 * Math.sin((2 * Math.PI * c) / CORNERS) })),
}))
// Five in each room, each on its own wall: 250 doors and 250 windows.
const openings = times(500, (i): Opening => {
  const room = rooms[i % ROOMS]
  const corner = Math.floor(i / ROOMS) * 2
  const base = { id: `opening-${i}`, wall: { a: room.corners[corner], b: room.corners[corner + 1] }, offset: 1, width: 20, height: 100 }
  return i % 2 === 0 ? { ...base, kind: 'door', sillHeight: 0, hinge: 'start', swing: 'in', room: room.id } : { ...base, kind: 'window', sillHeight: 90 }
})
// Five in each room. The first stands across the wall at its room's first corner.
const items = times(500, (i): Item => ({
  id: `item-${i}`,
  name: 'Box',
  templateId: 'box',
  size: { width: 50, depth: 50, height: 90 },
  colour: '#888888',
  position: { x: centre(i % ROOMS).x + 500 - Math.floor(i / ROOMS) * 100, z: centre(i % ROOMS).y },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
}))
const plan: Plan = { rooms, openings }

const timed = <T>(run: () => T): { result: T; ms: number } => {
  const start = performance.now()
  const result = run()
  return { result, ms: performance.now() - start }
}

describe('a home of 100 rooms × 100 corners, 500 doors and windows, and 500 items (#333)', () => {
  it('is refused on import', async () => {
    const home = newHome(plan)
    const file = { ...home, versions: [{ ...home.versions[0], items }] }
    expect(await importFile(new Blob([JSON.stringify(file)]))).toEqual({ ok: false, error: 'too-large' })
  })

  it('gets its clashes worked out within the time budget', () => {
    const { result, ms } = timed(() => findClashes(plan, items))
    const crossing = new Set(result.flatMap((clash) => (clash.kind === 'wall' ? [clash.item] : [])))
    expect(crossing).toEqual(new Set(times(ROOMS, (i) => `item-${i}`)))
    expect(ms).toBeLessThan(BUDGET_MS)
  }, 300_000)

  it('gets its window lights worked out within the time budget', () => {
    const { result, ms } = timed(() => windowLights(plan))
    expect(result).toHaveLength(250)
    expect(ms).toBeLessThan(BUDGET_MS)
  }, 60_000)

  it('has its walls, doors and windows drawn within the time budget', () => {
    const { result, ms } = timed(() => buildHome(plan))
    expect(result.panes).toHaveLength(250)
    expect(result.arcs).toHaveLength(250)
    expect(ms).toBeLessThan(BUDGET_MS)
  }, 60_000)
})

describe('the import limit on corners across all rooms (#333)', () => {
  /** Rooms of up to 50 corners each, `total` corners together. */
  const withCorners = (total: number) => {
    const counts = [...times(Math.floor(total / 50) - 1, () => 50), 50 + (total % 50)]
    return newHome({ rooms: counts.map((count, i) => ({ ...rooms[i], corners: rooms[i].corners.slice(0, count) })) })
  }

  it('opens a home at the limit and refuses one corner more', async () => {
    const at = withCorners(IMPORT_LIMITS.corners)
    expect(await importFile(new Blob([JSON.stringify(at)]))).toEqual({ ok: true, home: at })
    expect(await importFile(new Blob([JSON.stringify(withCorners(IMPORT_LIMITS.corners + 1))]))).toEqual({ ok: false, error: 'too-large' })
  })
})
