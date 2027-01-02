// Static downloads that end badly (#332): the client leaves early, or the file can't be read.
// `createReadStream` is wrapped, so the tests can see the file stream the server opened.

import { createReadStream, mkdtempSync, rmSync, writeFileSync, type ReadStream } from 'node:fs'
import http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest'
import { createApp } from './app.ts'

vi.mock('node:fs', async (original) => {
  const fs = await original<typeof import('node:fs')>()
  return { ...fs, createReadStream: vi.fn(fs.createReadStream) }
})

// Far more than the socket buffers hold, so the download can't finish before the client leaves.
const BIG_BYTES = 64 * 1024 * 1024
const opened = vi.mocked(createReadStream)
let distDir: string
let server: http.Server
let base: string

beforeAll(() => {
  distDir = mkdtempSync(path.join(tmpdir(), 'drafthouse-static-'))
  writeFileSync(path.join(distDir, 'index.html'), '<!doctype html><title>DraftHouse</title>')
  writeFileSync(path.join(distDir, 'big.js'), Buffer.alloc(BIG_BYTES, 'x'))
})

afterAll(() => rmSync(distDir, { recursive: true, force: true }))

beforeEach(async () => {
  opened.mockClear()
  const readLink = {
    lookup: async () => [],
    fetchOnce: async () => { throw new Error('not used') },
    allow: () => true,
  }
  server = createApp({ distDir, readLink })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})

afterEach(async () => {
  for (const { value } of opened.mock.results) (value as ReadStream).destroy()
  server.closeAllConnections()
  await new Promise((resolve) => server.close(resolve))
})

it('a download the client aborts closes its file', async () => {
  await new Promise<void>((resolve, reject) => {
    const request = http.get(`${base}/big.js`, (response) => {
      response.once('data', () => {
        response.destroy()
        resolve()
      })
    })
    request.on('error', reject)
  })
  expect(opened).toHaveBeenCalledTimes(1)
  const file = opened.mock.results[0].value as ReadStream
  await vi.waitFor(() => expect(file.closed).toBe(true), 3000)
  expect(file.bytesRead).toBeLessThan(BIG_BYTES)
})

it('a client that leaves before the response starts leaves no file open', async () => {
  // Cut the connection while the server is still looking the file up. Doing it from here makes the timing certain.
  const gone = new Promise<void>((resolve) => {
    server.once('request', (req, res) => {
      res.once('close', resolve)
      req.socket.destroy()
    })
  })
  await expect(fetch(`${base}/big.js`)).rejects.toThrow()
  await gone
  // Time for the server to finish looking the file up, and to open it if it is going to.
  await new Promise((resolve) => setTimeout(resolve, 300))
  const stillOpen = opened.mock.results.filter(({ value }) => !(value as ReadStream).closed)
  expect(stillOpen).toHaveLength(0)
})

it('a file that fails to open ends that download and does not crash the process', async () => {
  const crashes: unknown[] = []
  const onCrash = (error: unknown) => crashes.push(error)
  // Vitest's own listeners would fail the run; here a crash is what the test checks for.
  const others = process.listeners('uncaughtException')
  process.removeAllListeners('uncaughtException')
  process.on('uncaughtException', onCrash)
  try {
    const { createReadStream: open } = await vi.importActual<typeof import('node:fs')>('node:fs')
    opened.mockImplementationOnce(() => open(path.join(distDir, 'gone.js')))
    const ended = await fetch(`${base}/big.js`, { signal: AbortSignal.timeout(2000) })
      .then((response) => response.arrayBuffer())
      .then(() => 'complete', (error: Error) => error.name)
    expect(crashes).toEqual([])
    // The connection is cut: not a file that looks complete, and not a download that hangs.
    expect(ended).toBe('TypeError')
  } finally {
    process.off('uncaughtException', onCrash)
    for (const listener of others) process.on('uncaughtException', listener)
  }
  expect(await (await fetch(`${base}/`)).text()).toContain('DraftHouse')
})
