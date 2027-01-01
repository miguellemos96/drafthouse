// POST /api/read-link: a URL in, a product (or an error code) out. Never the raw page.

import type { Product } from './reader/extract.ts'
import { EXTRACT_TIMEOUT_MS, extractWithin } from './reader/extract-limit.ts'
import { photoColour } from './reader/photo.ts'
import {
  checkUrl, createInFlightLimit, LIMITS, safeFetch, safeFetchBytes,
  type FetchDeps, type InFlightLimit, type Limits, type ReadError,
} from './reader/safety.ts'

export interface ReadLinkDeps extends FetchDeps {
  /** Records one request from this visitor and says whether it is allowed. */
  allow: (ip: string) => boolean
  /** Reads running at once across all visitors. Defaults to the one shared `READS_IN_FLIGHT`. */
  inFlight?: InFlightLimit
  limits?: Limits
  /** Time for the whole read: page, extraction and photo. Defaults to `READ_DEADLINE_MS`. */
  deadlineMs?: number
}

export type ReadLinkResponse = { status: number; json: Product | { error: ReadError } }

/** Reads one instance runs at once, across all visitors (#142). Each holds a page, a parser worker and a photo. */
export const MAX_READS_IN_FLIGHT = 4
export const READS_IN_FLIGHT = createInFlightLimit(MAX_READS_IN_FLIGHT)
/** One deadline for the page, its extraction and the photo, so a slow shop can't hold a slot for longer (#330). */
export const READ_DEADLINE_MS = 10_000

export const STATUS: Record<ReadError, number> = {
  'invalid-url': 400,
  'blocked-address': 403,
  'nothing-found': 422,
  'rate-limited': 429,
  'fetch-failed': 502,
  'too-large': 502,
  timeout: 504,
}

const fail = (error: ReadError): ReadLinkResponse => ({ status: STATUS[error], json: { error } })

export const readLink = async (body: unknown, ip: string, deps: ReadLinkDeps): Promise<ReadLinkResponse> => {
  // A full instance, or a visitor whose last read is still running, refuses before the visitor's count is touched:
  // being turned away for load costs them nothing.
  const inFlight = deps.inFlight ?? READS_IN_FLIGHT
  if (!inFlight.enter(ip)) return fail('rate-limited')
  try {
    if (!deps.allow(ip)) return fail('rate-limited')
    return await read(body, deps)
  } finally {
    inFlight.leave(ip)
  }
}

const read = async (body: unknown, deps: ReadLinkDeps): Promise<ReadLinkResponse> => {
  const raw = typeof body === 'object' && body !== null ? (body as { url?: unknown }).url : undefined
  const url = checkUrl(raw)
  if (!url) return fail('invalid-url')

  const limits = deps.limits ?? LIMITS
  const deadline = performance.now() + (deps.deadlineMs ?? READ_DEADLINE_MS)
  /** `ms`, or what is left of the whole read if that is less. */
  const within = (ms: number) => Math.min(ms, deadline - performance.now())
  const fetchLimits = (): Limits => ({ ...limits, timeoutMs: within(limits.timeoutMs) })

  const page = await safeFetch(url, deps, fetchLimits())
  if (!page.ok) return fail(page.error)

  // In a worker with a time limit: a page that is slow to parse never blocks the server (#174).
  // Never more than the size limit reaches the parser (#142).
  const product = await extractWithin(page.body, page.url, within(EXTRACT_TIMEOUT_MS), limits.maxBytes)
  if (product === 'timeout') return fail('timeout')
  if (Object.keys(product).length === 0) return fail('nothing-found')
  const colour = await colourOf(product.photoUrl, deps, fetchLimits())
  return { status: 200, json: colour ? { ...product, colour } : product }
}

/** The photo's main colour, or undefined if it can't be fetched by the same rules or decoded. */
const colourOf = async (photoUrl: string | undefined, deps: ReadLinkDeps, limits: Limits): Promise<string | undefined> => {
  const url = checkUrl(photoUrl)
  if (!url) return undefined
  const photo = await safeFetchBytes(url, deps, limits)
  if (!photo.ok) return undefined
  return photoColour(photo.bytes)
}
