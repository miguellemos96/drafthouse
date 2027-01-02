// The save file: a Home as JSON text, with a `formatVersion` so older files can be migrated.
// See "Saving" in docs/spec.md. Doors and windows (`plan.openings`) came without a format bump: a file
// without them is a home with no openings, so there is nothing to migrate.
// Version 2 added measured items (`layout` and `measurements` on items). Both are optional, so a version 1
// file is already a valid version 2 file. A table's or a rug's `outline` came without a format bump: a file
// without it draws them square.
// Version 3 added styles (`style` on items). It is optional: an item without one has its template's first style.
import { FORMAT_VERSION, type Home } from './home.ts'
import { FLOOR_MATERIALS, type FloorMaterial } from './finishes.ts'
import type { Mount } from './item.ts'
import { ITEM_SIZE_LIMITS } from './newItem.ts'
import { openingsOf } from './openings.ts'
import { createRoom } from './plan.ts'
import { templateFor } from './placement.ts'
import { OUTLINES, resolveMeasured, type Outline } from './templates.ts'

export type FileError = 'not-json' | 'not-a-home' | 'newer-version' | 'too-large'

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
  // Styles: a sofa from before them looks modern, and says so.
  2: (file) => withItems(file, (item) => (item.templateId === 'sofa' ? { style: 'modern', ...item } : item)),
}

/** The file with every item changed. What isn't a list or an object is left for the shape check to refuse. */
function withItems(file: Data, change: (item: Data) => Data): Data {
  if (!Array.isArray(file.versions)) return file
  const versions = file.versions.map((version: unknown) =>
    isObject(version) && Array.isArray(version.items)
      ? { ...version, items: version.items.map((item: unknown) => (isObject(item) ? change(item) : item)) }
      : version,
  )
  return { ...file, versions }
}

export const toFile = (home: Home): string => JSON.stringify(home, null, 2)

export const fileName = (home: Home): string => `${home.name?.trim() || 'home'}.drafthouse.json`

/**
 * What an imported file may hold (#143). A home file can come from someone else, so it can't be big enough to
 * hang the tab. Some work grows with walls × items or walls × openings, so each count is kept low enough for the product (#333);
 * `corners` bounds the walls. The browser's own saved home isn't checked, so a home already saved always opens.
 * The file size also lets the home and its backup fit in the browser's storage of about 5 MB.
 */
export const IMPORT_LIMITS = {
  bytes: 2 * 1024 * 1024,
  rooms: 100,
  cornersPerRoom: 100,
  /** Across all rooms. */
  corners: 1000,
  openings: 200,
  versions: 50,
  itemsPerVersion: 300,
  /** Any one string: a name, a link, a colour. */
  textLength: 4096,
  /** Objects and lists inside each other. A home needs about 8. */
  depth: 20,
} as const

/** Reads a file the user picked, refusing one over the limits or with repeated ids. A file over the size limit is never read. */
export async function importFile(file: Pick<Blob, 'size' | 'text'>): Promise<ReadResult> {
  if (file.size > IMPORT_LIMITS.bytes) return { ok: false, error: 'too-large' }
  return fromFile(await file.text(), { imported: true })
}

/** Reads a home from its text. `imported` also applies the counts and lengths of IMPORT_LIMITS, and refuses repeated ids. */
export function fromFile(text: string, { imported = false } = {}): ReadResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, error: 'not-json' }
  }
  const migrated = migrate(data, MIGRATIONS, FORMAT_VERSION)
  if (!migrated.ok) return migrated
  // Before the shape check, which does more work the bigger the home is.
  if (imported && isOverLimits(migrated.file)) return { ok: false, error: 'too-large' }
  if (!isHome(migrated.file) || (imported && hasRepeatedIds(migrated.file))) return { ok: false, error: 'not-a-home' }
  return { ok: true, home: migrated.file }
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

const isLongerThan = (value: unknown, max: number) => Array.isArray(value) && value.length > max

/** Whether any text or key in the value is too long, or it is nested too deep. Fields the app doesn't know count too: they are saved. */
const hasLongTextOrDepth = (value: unknown, depth = 0): boolean => {
  if (isString(value)) return value.length > IMPORT_LIMITS.textLength
  if (typeof value !== 'object' || value === null) return false
  if (depth >= IMPORT_LIMITS.depth) return true
  return Object.entries(value).some(([key, inner]) => key.length > IMPORT_LIMITS.textLength || hasLongTextOrDepth(inner, depth + 1))
}

/** Whether a file, whatever its shape, is over the counts and lengths of IMPORT_LIMITS. */
const isOverLimits = (file: Data): boolean => {
  const plan = isObject(file.plan) ? file.plan : {}
  const rooms = Array.isArray(plan.rooms) ? plan.rooms : []
  const corners = rooms.reduce((sum: number, room) => sum + (isObject(room) && Array.isArray(room.corners) ? room.corners.length : 0), 0)
  const versions = Array.isArray(file.versions) ? file.versions : []
  return (
    rooms.length > IMPORT_LIMITS.rooms ||
    rooms.some((room) => isObject(room) && isLongerThan(room.corners, IMPORT_LIMITS.cornersPerRoom)) ||
    corners > IMPORT_LIMITS.corners ||
    isLongerThan(plan.openings, IMPORT_LIMITS.openings) ||
    versions.length > IMPORT_LIMITS.versions ||
    versions.some((version) => isObject(version) && isLongerThan(version.items, IMPORT_LIMITS.itemsPerVersion)) ||
    hasLongTextOrDepth(file)
  )
}

/** Whether two rooms, two doors or windows, or two items in one version share an id (#385). */
const hasRepeatedIds = ({ plan, versions }: Home): boolean =>
  [plan.rooms, openingsOf(plan), ...versions.map((version) => version.items)].some(
    (list: { id: string }[]) => new Set(list.map(({ id }) => id)).size < list.length,
  )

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
  hasKnownStyle(item) &&
  hasValidMeasurements(item)

const hasKnownStyle = (item: Data) =>
  item.style === undefined || (templateFor(item.templateId as string).styles ?? []).some((style) => style.id === item.style)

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
