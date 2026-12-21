// The save file: a Home as JSON text, with a `formatVersion` so older files can be migrated.
// See "Saving" in docs/spec.md. Doors and windows (`plan.openings`) came without a format bump: a file
// without them is a home with no openings, so there is nothing to migrate.
// Version 2 added measured items (`layout` and `measurements` on items). Both are optional, so a version 1
// file is already a valid version 2 file. A table's or a rug's `outline` came without a format bump: a file
// without it draws them square.
import { FORMAT_VERSION, type Home } from './home.ts'
import { FLOOR_MATERIALS, type FloorMaterial } from './finishes.ts'
import type { Mount } from './item.ts'
import { ITEM_SIZE_LIMITS } from './newItem.ts'
import { createRoom } from './plan.ts'
import { templateFor } from './placement.ts'
import { OUTLINES, resolveMeasured, type Outline } from './templates.ts'

export type FileError = 'not-json' | 'not-a-home' | 'newer-version'

export type ReadResult = { ok: true; home: Home } | { ok: false; error: FileError }

type Data = Record<string, unknown>

/** Turns a file of format `n` into a file of format `n + 1`. */
export type Migration = (file: Data) => Data

/**
 * Keyed by the format a migration starts from: `MIGRATIONS[1]` turns a version 1 file into
 * version 2. When FORMAT_VERSION goes up, add the migration from the previous version here.
 */
export const MIGRATIONS: Record<number, Migration> = {
  // Measured items: an item without a layout or measurements is drawn from its size as before.
  1: (file) => file,
}

export const toFile = (home: Home): string => JSON.stringify(home, null, 2)

export const fileName = (home: Home): string => `${home.name?.trim() || 'home'}.drafthouse.json`

export function fromFile(text: string): ReadResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, error: 'not-json' }
  }
  const migrated = migrate(data, MIGRATIONS, FORMAT_VERSION)
  if (!migrated.ok) return migrated
  return isHome(migrated.file) ? { ok: true, home: migrated.file } : { ok: false, error: 'not-a-home' }
}

/** Runs the migrations from the file's format up to `target`. */
export function migrate(
  data: unknown,
  migrations: Record<number, Migration>,
  target: number,
): { ok: true; file: Data } | { ok: false; error: FileError } {
  if (!isObject(data)) return { ok: false, error: 'not-a-home' }
  const from = data.formatVersion
  if (typeof from !== 'number' || !Number.isInteger(from) || from < 1) return { ok: false, error: 'not-a-home' }
  if (from > target) return { ok: false, error: 'newer-version' }
  let file = data
  for (let version = from; version < target; version++) {
    const step = migrations[version]
    if (!step) throw new Error(`No migration from save format ${version}.`)
    file = { ...step(file), formatVersion: version + 1 }
  }
  return { ok: true, file }
}

// ── shape checks ────────────────────────────────────────────────────

const isObject = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value)
const isString = (value: unknown): value is string => typeof value === 'string'
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)
const optional = <T>(value: unknown, check: (v: unknown) => v is T) => value === undefined || check(value)
const hasNumbers = (value: unknown, keys: string[]) => isObject(value) && keys.every((k) => isNumber(value[k]))

const MOUNTS: readonly Mount[] = ['floor', 'wall', 'ceiling', 'on-item']

const isRoom = (room: unknown) => {
  if (!isObject(room) || !isString(room.id) || !isString(room.name) || !isNumber(room.height) || room.height <= 0) return false
  if (!Array.isArray(room.corners) || !room.corners.every((p) => hasNumbers(p, ['x', 'y']))) return false
  try {
    createRoom({ id: room.id, name: room.name, height: room.height, corners: room.corners })
    return true
  } catch {
    return false
  }
}

const isPoint = (p: unknown) => hasNumbers(p, ['x', 'y'])

const isOpening = (opening: unknown) => {
  if (!isObject(opening) || !isString(opening.id) || !isObject(opening.wall) || !isPoint(opening.wall.a) || !isPoint(opening.wall.b)) return false
  if (!['offset', 'width', 'height', 'sillHeight'].every((k) => isNumber(opening[k]))) return false
  if (opening.kind === 'window') return true
  return opening.kind === 'door' && ['start', 'end'].includes(opening.hinge as string) && ['in', 'out'].includes(opening.swing as string) && isString(opening.room)
}

const isProduct = (product: unknown) =>
  isObject(product) &&
  optional(product.url, isString) &&
  optional(product.price, isNumber) &&
  optional(product.currency, isString) &&
  optional(product.photoUrl, isString)

const isMeasurements = (value: unknown) => isObject(value) && Object.values(value).every(isNumber)

// A measured item needs a layout its template knows and measurements within the limits.
const hasValidMeasurements = (item: Data) => {
  if (!optional(item.layout, isString) || (item.measurements !== undefined && !isMeasurements(item.measurements))) return false
  const resolved = resolveMeasured(templateFor(item.templateId as string), item as Parameters<typeof resolveMeasured>[1])
  return resolved === null || resolved.problems.length === 0
}

// Bounds, so that a shared file can't make the app build or draw a huge item (#186). Sizes
// use the app's own item limit. Positions and elevations allow a kilometre each way.
const MAX_COORDINATE = 100_000
const isSize = (value: unknown) =>
  isObject(value) && ['width', 'depth', 'height'].every((k) => isNumber(value[k]) && value[k] <= ITEM_SIZE_LIMITS.max)
const isCoordinate = (value: unknown) => isNumber(value) && Math.abs(value) <= MAX_COORDINATE

const isItem = (item: unknown) =>
  isObject(item) &&
  isString(item.id) &&
  isString(item.name) &&
  isString(item.templateId) &&
  isSize(item.size) &&
  isString(item.colour) &&
  isObject(item.position) &&
  isCoordinate(item.position.x) &&
  isCoordinate(item.position.z) &&
  isCoordinate(item.elevation) &&
  isNumber(item.rotation) &&
  MOUNTS.includes(item.mount as Mount) &&
  (item.product === undefined || isProduct(item.product)) &&
  (item.outline === undefined || OUTLINES.includes(item.outline as Outline)) &&
  hasValidMeasurements(item)

const isStringRecord = (value: unknown) => isObject(value) && Object.values(value).every(isString)

const isRoomFinish = (finish: unknown) =>
  isObject(finish) &&
  (finish.floor === undefined || FLOOR_MATERIALS.includes(finish.floor as FloorMaterial)) &&
  optional(finish.floorColour, isString) &&
  (finish.walls === undefined || isStringRecord(finish.walls))

// Finishes came without a format bump: every finish is optional and falls back to a default.
const isFinishes = (finishes: unknown) =>
  isObject(finishes) && (finishes.rooms === undefined || (isObject(finishes.rooms) && Object.values(finishes.rooms).every(isRoomFinish)))

const isVersion = (version: unknown) =>
  isObject(version) &&
  isString(version.id) &&
  isString(version.name) &&
  Array.isArray(version.items) &&
  version.items.every(isItem) &&
  (version.finishes === undefined || isFinishes(version.finishes))

function isHome(data: Data): data is Home {
  if (data.formatVersion !== FORMAT_VERSION || !optional(data.name, isString)) return false
  if (!isObject(data.plan) || !Array.isArray(data.plan.rooms) || !data.plan.rooms.every(isRoom)) return false
  if (data.plan.openings !== undefined && !(Array.isArray(data.plan.openings) && data.plan.openings.every(isOpening))) return false
  const { versions } = data
  if (!Array.isArray(versions) || versions.length === 0 || !versions.every(isVersion)) return false
  const ids = versions.map((v: Data) => v.id)
  return new Set(ids).size === ids.length && ids.includes(data.currentVersionId)
}
