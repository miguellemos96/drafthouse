// The server, in-process: listens on a free port on 127.0.0.1 and is closed after each test.

import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import net, { type AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { createApp, TIMEOUTS, type AppOptions } from './app.ts'
import type { ReadLinkDeps } from './readLink.ts'
import { createRateLimiter, LIMITS } from './reader/safety.ts'

let distDir: string
let close: (() => Promise<void>) | undefined

beforeAll(() => {
  distDir = mkdtempSync(path.join(tmpdir(), 'drafthouse-dist-'))
  writeFileSync(path.join(distDir, 'index.html'), '<!doctype html><title>DraftHouse</title>')
  mkdirSync(path.join(distDir, 'assets'))
  writeFileSync(path.join(distDir, 'assets', 'app.js'), 'console.log(1)')
})

afterAll(() => rmSync(distDir, { recursive: true, force: true }))

afterEach(async () => {
  await close?.()
  close = undefined
})

async function* body(text: string) {
  yield new TextEncoder().encode(text)
}

const deps: ReadLinkDeps = {
  lookup: async () => ['93.184.215.14'],
  fetchOnce: async () => ({
    status: 200,
    contentType: 'text/html',
    body: body('<meta property="og:title" content="Cama 150x190"><p>RAW</p>'),
    discard: () => {},
  }),
  allow: () => true,
}

const start = async (readLink: ReadLinkDeps = deps, clientIpHeader?: string) => {
  const server = createApp({ distDir, readLink, clientIpHeader })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  close = () => new Promise((resolve) => server.close(() => resolve()))
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`
}

const post = (base: string, payload: string) =>
  fetch(`${base}/api/read-link`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload })

describe('server', () => {
  it('reads a link and returns only the product as JSON', async () => {
    const base = await start()
    const response = await post(base, JSON.stringify({ url: 'https://shop.example/cama' }))
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('application/json')
    const text = await response.text()
    expect(JSON.parse(text)).toEqual({ name: 'Cama 150x190', templateGuess: 'bed' })
    expect(text).not.toContain('RAW')
  })

  it('returns error codes with their status', async () => {
    const base = await start()
    const blocked = await post(base, JSON.stringify({ url: 'http://127.0.0.1/' }))
    expect(blocked.status).toBe(403)
    expect(await blocked.json()).toEqual({ error: 'blocked-address' })

    const notJson = await post(base, 'not json')
    expect(notJson.status).toBe(400)
    expect(await notJson.json()).toEqual({ error: 'invalid-url' })
  })

  it('rate-limits by the caller address', async () => {
    const seen: string[] = []
    const base = await start({ ...deps, allow: (ip) => (seen.push(ip), false) })
    const response = await post(base, JSON.stringify({ url: 'https://shop.example/cama' }))
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ error: 'rate-limited' })
    expect(seen).toHaveLength(1)
    expect(seen[0]).toMatch(/127\.0\.0\.1$/)
  })

  it('rate-limits by the CLIENT_IP_HEADER address when it is set', async () => {
    const base = await start({ ...deps, allow: createRateLimiter() }, 'true-client-ip')
    const from = (ip: string) =>
      fetch(`${base}/api/read-link`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'True-Client-IP': ip },
        body: JSON.stringify({ url: 'https://shop.example/cama' }),
      })
    for (let i = 0; i < 20; i++) expect((await from('1.2.3.4')).status).toBe(200)
    const twentyFirst = await from('1.2.3.4')
    expect(twentyFirst.status).toBe(429)
    expect(await twentyFirst.json()).toEqual({ error: 'rate-limited' })
    expect((await from('5.6.7.8')).status).toBe(200)
  })

  it('ignores True-Client-IP when CLIENT_IP_HEADER is not set', async () => {
    const seen: string[] = []
    const base = await start({ ...deps, allow: (ip) => (seen.push(ip), true) })
    await fetch(`${base}/api/read-link`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'True-Client-IP': '1.2.3.4' },
      body: JSON.stringify({ url: 'https://shop.example/cama' }),
    })
    expect(seen).toHaveLength(1)
    expect(seen[0]).toMatch(/127\.0\.0\.1$/)
  })

  it('answers the health check with 200 ok', async () => {
    const base = await start()
    const response = await fetch(`${base}/healthz`)
    expect(response.status).toBe(200)
    expect(await response.text()).toBe('ok')
  })

  it('accepts only POST on the API', async () => {
    const base = await start()
    expect((await fetch(`${base}/api/read-link`)).status).toBe(405)
  })

  it('serves the built site from dist/', async () => {
    const base = await start()
    const index = await fetch(`${base}/`)
    expect(index.status).toBe(200)
    expect(index.headers.get('content-type')).toContain('text/html')
    expect(await index.text()).toContain('<title>DraftHouse</title>')

    const script = await fetch(`${base}/assets/app.js`)
    expect(script.headers.get('content-type')).toContain('text/javascript')
    expect(await script.text()).toBe('console.log(1)')

    expect((await fetch(`${base}/assets/missing.js`)).status).toBe(404)
    expect(await (await fetch(`${base}/some/route`)).text()).toContain('DraftHouse')
  })

  it('never serves files outside dist/', async () => {
    const base = await start()
    for (const attempt of ['/..%2fpackage.json', '/%2e%2e/%2e%2e/package.json', '/assets/..%2f..%2fsecret.txt']) {
      const response = await fetch(`${base}${attempt}`)
      expect(response.status).toBe(404)
    }
  })

  it('sends security headers and a CSP on every response (#132)', async () => {
    const base = await start()
    const responses = [
      await fetch(`${base}/`),
      await fetch(`${base}/assets/app.js`),
      await fetch(`${base}/assets/missing.js`),
      await fetch(`${base}/healthz`),
      await fetch(`${base}/api/read-link`),
      await post(base, JSON.stringify({ url: 'https://shop.example/cama' })),
    ]
    for (const response of responses) {
      const csp = response.headers.get('content-security-policy') ?? ''
      const directives = new Map(csp.split(';').map((d) => d.trim().split(/\s+/)).map(([name, ...values]) => [name, values]))
      expect(directives.get('default-src')).toEqual(["'self'"])
      expect(directives.get('script-src')).toEqual(["'self'"])
      expect(directives.get('connect-src')).toEqual(["'self'"])
      expect(directives.get('object-src')).toEqual(["'none'"])
      expect(directives.get('frame-ancestors')).toEqual(["'none'"])
      // Shop photo thumbnails and measurement drawings load straight from the shop.
      expect(directives.get('img-src')).toEqual(["'self'", 'https:', 'data:'])
      expect(response.headers.get('x-content-type-options')).toBe('nosniff')
      expect(response.headers.get('referrer-policy')).toBe('no-referrer')
      expect(response.headers.get('x-frame-options')).toBe('DENY')
      expect(response.headers.get('permissions-policy')).toContain('camera=()')
      expect(response.headers.get('permissions-policy')).toContain('geolocation=()')
    }
  })
})

describe('timeouts (#141)', () => {
  /** Opens a raw connection, sends `text`, and resolves with what the server sent back once it closes the connection. */
  const stall = (base: string, text: string) =>
    new Promise<{ reply: string; ms: number }>((resolve, reject) => {
      const { hostname, port } = new URL(base)
      const started = Date.now()
      let reply = ''
      const socket = net.connect(Number(port), hostname, () => socket.write(text))
      socket.setEncoding('utf8')
      socket.on('data', (chunk) => (reply += chunk))
      socket.on('error', reject)
      socket.on('close', () => resolve({ reply, ms: Date.now() - started }))
    })

  const startWith = async (timeouts: AppOptions['timeouts']) => {
    const server = createApp({ distDir, readLink: deps, timeouts })
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    close = () => new Promise((resolve) => server.close(() => resolve()))
    return { server, base: `http://127.0.0.1:${(server.address() as AddressInfo).port}` }
  }

  it('sets header, request and body time limits that leave room for a 10-second link read', () => {
    const server = createApp({ distDir, readLink: deps })
    expect(server.headersTimeout).toBe(TIMEOUTS.headersMs)
    expect(server.requestTimeout).toBe(TIMEOUTS.requestMs)
    expect(TIMEOUTS.headersMs).toBeLessThanOrEqual(TIMEOUTS.requestMs)
    expect(TIMEOUTS.bodyMs).toBeLessThan(TIMEOUTS.requestMs)
    // The link read happens after the request has arrived, so these limits never cut it short;
    // they only need to be long enough for a slow phone to send a small request.
    expect(TIMEOUTS.headersMs).toBeGreaterThanOrEqual(5_000)
    expect(TIMEOUTS.requestMs).toBeLessThanOrEqual(30_000)
    expect(LIMITS.timeoutMs).toBe(10_000)
  })

  it('closes a request that stalls sending its body, with 408', async () => {
    const { base } = await startWith({ bodyMs: 200 })
    const head = 'POST /api/read-link HTTP/1.1\r\nHost: x\r\nContent-Type: application/json\r\nContent-Length: 100\r\n\r\n'
    const { reply, ms } = await stall(base, `${head}{"url":`)
    expect(reply).toMatch(/^HTTP\/1\.1 408 /)
    expect(reply).toContain('"error":"timeout"')
    expect(ms).toBeLessThan(5_000)
  })

  it('closes a connection that stalls sending its headers', async () => {
    const { base } = await startWith({ headersMs: 200, requestMs: 400, checkEveryMs: 50 })
    const { ms } = await stall(base, 'POST /api/read-link HTTP/1.1\r\nHost: x\r\n')
    expect(ms).toBeLessThan(5_000)
  })

  it('still reads a request whose body arrives in time', async () => {
    const { base } = await startWith({ bodyMs: 2_000 })
    const response = await post(base, JSON.stringify({ url: 'https://shop.example/cama' }))
    expect(response.status).toBe(200)
  })
})

describe('link reads from other sites (#388)', () => {
  /** Sends a link read with these headers. `used` lists what it took: a place among the running reads, and one of the visitor's reads. */
  const readWith = async (headers: Record<string, string>) => {
    const used: string[] = []
    const base = await start({
      ...deps,
      allow: () => (used.push('read'), true),
      inFlight: { enter: () => (used.push('slot'), true), leave: () => {}, size: () => 0 },
    })
    // Bytes, so that fetch adds no content type of its own.
    const payload = new TextEncoder().encode(JSON.stringify({ url: 'https://shop.example/cama' }))
    const response = await fetch(`${base}/api/read-link`, { method: 'POST', headers, body: payload })
    return { status: response.status, used }
  }

  it.each(['text/plain', 'text/plain; x=application/json', 'application/x-www-form-urlencoded', 'application/jsonp'])('refuses the content type %s', async (type) => {
    expect(await readWith({ 'content-type': type })).toEqual({ status: 415, used: [] })
  })

  it('refuses a request without a content type', async () => {
    expect(await readWith({})).toEqual({ status: 415, used: [] })
  })

  it('refuses a cross-site request, even with JSON', async () => {
    expect(await readWith({ 'content-type': 'application/json', 'sec-fetch-site': 'cross-site' })).toEqual({ status: 403, used: [] })
  })

  it.each([
    ['from the app', { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }],
    ['without Sec-Fetch-Site', { 'content-type': 'application/json' }],
    ['with a charset', { 'content-type': 'Application/JSON; charset=utf-8' }],
  ])('reads a link %s', async (_, headers) => {
    expect(await readWith(headers)).toEqual({ status: 200, used: ['slot', 'read'] })
  })
})
