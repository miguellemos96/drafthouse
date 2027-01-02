// The HTTP server: the built site from `dist/`, `POST /api/read-link` and `GET /healthz`.

import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import http, { type IncomingMessage, type ServerResponse } from 'node:http'
import path from 'node:path'
import { pipeline } from 'node:stream'
import { clientIp } from './clientIp.ts'
import { readLink, type ReadLinkDeps } from './readLink.ts'
import { SECURITY_HEADERS } from './securityHeaders.ts'

export interface AppOptions {
  distDir: string
  readLink: ReadLinkDeps
  /** The header with the visitor IP, set by a trusted proxy (`CLIENT_IP_HEADER`). */
  clientIpHeader?: string
  /** Shorter time limits, for tests. */
  timeouts?: Partial<Timeouts>
}

/**
 * How long a client may take, so a slow client can't hold connections open (#141, #388).
 * The first three count only while the request arrives: the link read (up to 10 s, see READ_DEADLINE_MS in
 * readLink.ts) starts after that and is never cut short by them.
 * - `headersMs`: all the headers.
 * - `requestMs`: the whole request, headers and body.
 * - `bodyMs`: the body of an API call, from when its headers arrived.
 * - `checkEveryMs`: how often Node checks the first two.
 * - `idleMs`: a connection with no traffic either way, such as a download the client stopped reading. Longer
 *   than a link read, which sends nothing until it is done.
 */
export type Timeouts = { headersMs: number; requestMs: number; bodyMs: number; checkEveryMs: number; idleMs: number }

export const TIMEOUTS: Timeouts = { headersMs: 10_000, requestMs: 15_000, bodyMs: 5_000, checkEveryMs: 1_000, idleMs: 30_000 }

const MAX_REQUEST_BYTES = 16 * 1024

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
}

const sendJson = (res: ServerResponse, status: number, json: unknown) => {
  const body = JSON.stringify(json)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(body)
}

/**
 * The status that refuses a link read another site made its visitor's browser send, or undefined to go on (#388).
 * A browser sends JSON to another site only after asking, and this server never agrees. Older browsers don't send
 * `Sec-Fetch-Site`, so a request without it is fine.
 */
const refusal = ({ headers }: IncomingMessage): number | undefined => {
  if (headers['sec-fetch-site'] === 'cross-site') return 403
  const type = headers['content-type']?.split(';')[0].trim().toLowerCase()
  return type === 'application/json' ? undefined : 415
}

const TIMED_OUT = Symbol('timed out')

/** The request body as JSON, undefined if it is too big or not JSON, or TIMED_OUT if it doesn't all arrive within `ms`. */
const readJson = async (req: IncomingMessage, ms: number): Promise<unknown> => {
  const chunks: Buffer[] = []
  let size = 0
  const read = (async () => {
    for await (const chunk of req as AsyncIterable<Buffer>) {
      size += chunk.length
      if (size > MAX_REQUEST_BYTES) return false
      chunks.push(chunk)
    }
    return true
  })()
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<typeof TIMED_OUT>((resolve) => (timer = setTimeout(() => resolve(TIMED_OUT), ms)))
  const result = await Promise.race([read, late]).finally(() => clearTimeout(timer))
  if (result === TIMED_OUT) {
    // Stop reading: the connection is closed once the answer is sent.
    read.catch(() => {})
    return TIMED_OUT
  }
  if (!result) return undefined
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return undefined
  }
}

const fileIn = async (dir: string, file: string) => {
  try {
    return (await stat(path.join(dir, file))).isFile() ? path.join(dir, file) : undefined
  } catch {
    return undefined
  }
}

const serveStatic = async (req: IncomingMessage, res: ServerResponse, distDir: string) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { allow: 'GET, HEAD' }).end()
    return
  }
  let pathname: string
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname)
  } catch {
    res.writeHead(400).end()
    return
  }
  const root = path.resolve(distDir)
  const wanted = path.resolve(root, `.${pathname}`)
  if (wanted !== root && !wanted.startsWith(root + path.sep)) {
    res.writeHead(404).end()
    return
  }
  const relative = path.relative(root, wanted)
  // Unknown paths without an extension are app routes: they get the app.
  const file = (await fileIn(root, relative)) ?? (await fileIn(root, path.join(relative, 'index.html'))) ??
    (path.extname(pathname) === '' ? await fileIn(root, 'index.html') : undefined)
  if (!file) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found')
    return
  }
  res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream' })
  if (req.method === 'HEAD') {
    res.end()
    return
  }
  // The client left while the file was looked up: `pipeline` would open the file and never close it (#332).
  if (res.destroyed) return
  // Not `pipe`: it leaves the file open when the client goes away, and a file error would stop the process (#332).
  pipeline(createReadStream(file), res, () => {})
}

export const createApp = (options: AppOptions) => {
  const timeouts = { ...TIMEOUTS, ...options.timeouts }
  const limits = { headersTimeout: timeouts.headersMs, requestTimeout: timeouts.requestMs, connectionsCheckingInterval: timeouts.checkEveryMs }
  const server = http.createServer(limits, (req, res) => {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value)
    const handle = async () => {
      const pathname = (req.url ?? '/').split('?')[0]
      if (pathname === '/healthz') {
        res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }).end('ok')
        return
      }
      if (pathname === '/api/read-link') {
        if (req.method !== 'POST') {
          res.writeHead(405, { allow: 'POST' }).end()
          return
        }
        const refused = refusal(req)
        if (refused) {
          res.writeHead(refused).end()
          return
        }
        const body = await readJson(req, timeouts.bodyMs)
        if (body === TIMED_OUT) {
          res.shouldKeepAlive = false
          sendJson(res, 408, { error: 'timeout' })
          res.on('finish', () => req.socket.destroy())
          return
        }
        const ip = clientIp(req.headers, req.socket.remoteAddress, options.clientIpHeader)
        const result = await readLink(body, ip, options.readLink)
        sendJson(res, result.status, result.json)
        return
      }
      await serveStatic(req, res, options.distDir)
    }
    handle().catch(() => {
      if (!res.headersSent) sendJson(res, 500, { error: 'fetch-failed' })
      else res.destroy()
    })
  })
  server.timeout = timeouts.idleMs
  return server
}
