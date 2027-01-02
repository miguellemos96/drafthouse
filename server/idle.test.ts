// Connections with no traffic (#388): a client that stops reading is cut off; a slow download and a link read are not.

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import net, { type AddressInfo, type Socket } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, afterEach, beforeAll, expect, it } from 'vitest'
import { createApp, TIMEOUTS } from './app.ts'
import { READ_DEADLINE_MS, type ReadLinkDeps } from './readLink.ts'

const MB = 1024 * 1024
let distDir: string
let server: http.Server
let clients: Socket[] = []

beforeAll(() => {
  distDir = mkdtempSync(path.join(tmpdir(), 'drafthouse-idle-'))
  // Far more than the socket buffers hold, so a client that doesn't read stalls the download.
  writeFileSync(path.join(distDir, 'big.js'), Buffer.alloc(64 * MB, 'x'))
  writeFileSync(path.join(distDir, 'slow.js'), Buffer.alloc(8 * MB, 'x'))
})

afterAll(() => rmSync(distDir, { recursive: true, force: true }))

afterEach(async () => {
  for (const client of clients) client.destroy()
  clients = []
  server.closeAllConnections()
  await new Promise((resolve) => server.close(resolve))
})

const start = async (idleMs: number, fetchOnce: ReadLinkDeps['fetchOnce'] = async () => { throw new Error('not used') }) => {
  const readLink: ReadLinkDeps = { lookup: async () => ['93.184.215.14'], fetchOnce, allow: () => true }
  server = createApp({ distDir, readLink, timeouts: { idleMs } })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  return (server.address() as AddressInfo).port
}

/** Opens a connection that sends `text` and never reads the answer. Resolves with whether the server closed it within `ms`. */
const closedWithin = async (port: number, text: string, ms: number) => {
  const accepted = new Promise<Socket>((resolve) => server.once('connection', resolve))
  const client = net.connect(port, '127.0.0.1', () => client.write(text))
  client.on('error', () => {})
  clients.push(client)
  const socket = await accepted
  return new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => resolve(false), ms)
    socket.once('close', () => {
      clearTimeout(timer)
      resolve(true)
    })
  })
}

it('closes a download that the client stops reading', async () => {
  const port = await start(300)
  expect(await closedWithin(port, 'GET /big.js HTTP/1.1\r\nHost: x\r\n\r\n', 4000)).toBe(true)
})

it('closes a connection that never sends a request', async () => {
  const port = await start(300)
  expect(await closedWithin(port, '', 4000)).toBe(true)
})

it('does not cut off a slow download that is still moving', async () => {
  const idleMs = 1000
  const port = await start(idleMs)
  const started = performance.now()
  const bytes = await new Promise<number>((resolve, reject) => {
    http.get({ port, host: '127.0.0.1', path: '/slow.js', agent: false }, (response) => {
      let size = 0
      response.on('data', (chunk: Buffer) => {
        size += chunk.length
        response.pause()
        setTimeout(() => response.resume(), 10)
      })
      response.on('end', () => resolve(size))
      response.on('error', reject)
    }).on('error', reject)
  })
  expect(bytes).toBe(8 * MB)
  expect(performance.now() - started).toBeGreaterThan(2 * idleMs)
}, 30_000)

it('does not cut off a link read, which takes up to 10 seconds with no traffic', async () => {
  expect(TIMEOUTS.idleMs).toBe(30_000)
  expect(TIMEOUTS.idleMs).toBeGreaterThan(2 * READ_DEADLINE_MS)
  // The same proportion, 50 times faster.
  const port = await start(TIMEOUTS.idleMs / 50, async () => {
    await new Promise((resolve) => setTimeout(resolve, READ_DEADLINE_MS / 50))
    const body = (async function* () { yield new TextEncoder().encode('<meta property="og:title" content="Cama">') })()
    return { status: 200, contentType: 'text/html', body, discard: () => {} }
  })
  const response = await fetch(`http://127.0.0.1:${port}/api/read-link`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url: 'https://shop.example/cama' }),
  })
  expect(response.status).toBe(200)
  expect(await response.json()).toMatchObject({ name: 'Cama' })
})
