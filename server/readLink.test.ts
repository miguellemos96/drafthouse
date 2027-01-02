import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { MAX_READS_IN_FLIGHT, READS_IN_FLIGHT, readLink, type ReadLinkDeps } from './readLink.ts'
import { photoColour } from './reader/photo.ts'
import { createInFlightLimit, createRateLimiter, type FetchOnce, type RawResponse } from './reader/safety.ts'

const fixture = (name: string) => readFileSync(new URL(`./reader/fixtures/${name}`, import.meta.url), 'utf8')

async function* chunks(...parts: Uint8Array[]) {
  for (const part of parts) yield part
}

const html = (text: string): RawResponse =>
  ({ status: 200, contentType: 'text/html', body: chunks(new TextEncoder().encode(text)), discard: () => {} })

const fakeDeps = (pages: Record<string, () => RawResponse>, extra: Partial<ReadLinkDeps> = {}): ReadLinkDeps => {
  const fetchOnce: FetchOnce = async (url) =>
    pages[url.href]?.() ?? { status: 404, body: chunks(), discard: () => {} }
  return {
    lookup: async (host) => (host === 'localhost' ? ['127.0.0.1', '::1'] : ['93.184.215.14']),
    fetchOnce,
    allow: () => true,
    ...extra,
  }
}

const IP = '203.0.113.7'

describe('readLink', () => {
  describe('acceptance scenarios', () => {
    it.each(['http://127.0.0.1/', 'http://localhost/', 'http://[::1]/', 'http://169.254.169.254/', 'http://10.0.0.5/'])(
      '%s returns blocked-address', async (url) => {
        expect(await readLink({ url }, IP, fakeDeps({}))).toEqual({ status: 403, json: { error: 'blocked-address' } })
      },
    )

    it.each(['ftp://example.com/x', 'http://example.com:8080/'])('%s returns invalid-url', async (url) => {
      expect(await readLink({ url }, IP, fakeDeps({}))).toEqual({ status: 400, json: { error: 'invalid-url' } })
    })

    it('a public page that redirects to http://192.168.1.1/ returns blocked-address', async () => {
      const deps = fakeDeps({
        'https://shop.example/p/1': () => ({ status: 301, location: 'http://192.168.1.1/', body: chunks(), discard: () => {} }),
        'http://192.168.1.1/': () => html(fixture('json-ld.html')),
      })
      expect(await readLink({ url: 'https://shop.example/p/1' }, IP, deps))
        .toEqual({ status: 403, json: { error: 'blocked-address' } })
    })

    it('a fake page of 6 MB returns too-large', async () => {
      const big = '<html><body>' + 'x'.repeat(6 * 1024 * 1024) + '</body></html>'
      const deps = fakeDeps({ 'https://shop.example/big': () => html(big) })
      expect(await readLink({ url: 'https://shop.example/big' }, IP, deps))
        .toEqual({ status: 502, json: { error: 'too-large' } })
    })

    it('the 21st request from one IP within 10 minutes returns rate-limited', async () => {
      let now = 0
      const deps = fakeDeps({}, { allow: createRateLimiter(20, 10 * 60_000, () => now) })
      for (let i = 0; i < 20; i++) {
        now += 25_000
        expect((await readLink({ url: 'ftp://x/' }, IP, deps)).json).toEqual({ error: 'invalid-url' })
      }
      expect(await readLink({ url: 'https://shop.example/p/1' }, IP, deps))
        .toEqual({ status: 429, json: { error: 'rate-limited' } })
      expect((await readLink({ url: 'ftp://x/' }, '198.51.100.9', deps)).json).toEqual({ error: 'invalid-url' })
    })
  })

  it('returns the product extracted from the page, and nothing else', async () => {
    const page = '<meta property="og:title" content="Sofá de 3 plazas"><meta property="og:image" content="/img/s.jpg">' +
      '<p>SECRET-PAGE-TEXT</p>'
    const deps = fakeDeps({ 'https://shop.example/p/1': () => html(page) })
    const result = await readLink({ url: 'https://shop.example/p/1' }, IP, deps)
    expect(result).toEqual({
      status: 200,
      json: { name: 'Sofá de 3 plazas', photoUrl: 'https://shop.example/img/s.jpg', templateGuess: 'sofa' },
    })
    expect(JSON.stringify(result)).not.toContain('SECRET-PAGE-TEXT')
  })

  it('resolves the photo against the page it was redirected to', async () => {
    const deps = fakeDeps({
      'https://shop.example/p/1': () => ({ status: 302, location: 'https://www.shop.example/p/1', body: chunks(), discard: () => {} }),
      'https://www.shop.example/p/1': () => html('<meta property="og:title" content="Sofa"><meta property="og:image" content="/s.jpg">'),
    })
    expect((await readLink({ url: 'https://shop.example/p/1' }, IP, deps)).json)
      .toMatchObject({ photoUrl: 'https://www.shop.example/s.jpg' })
  })

  it('returns nothing-found for a page with no product data', async () => {
    const deps = fakeDeps({ 'https://shop.example/p/1': () => html(fixture('nothing.html')) })
    expect(await readLink({ url: 'https://shop.example/p/1' }, IP, deps))
      .toEqual({ status: 422, json: { error: 'nothing-found' } })
  })

  it('returns fetch-failed when the shop answers with an error', async () => {
    expect(await readLink({ url: 'https://shop.example/missing' }, IP, fakeDeps({})))
      .toEqual({ status: 502, json: { error: 'fetch-failed' } })
  })

  it('returns timeout with a 504', async () => {
    const deps = fakeDeps({}, {
      fetchOnce: () => new Promise(() => {}),
      limits: { maxRedirects: 3, timeoutMs: 20, maxBytes: 1000 },
    })
    expect(await readLink({ url: 'https://shop.example/slow' }, IP, deps))
      .toEqual({ status: 504, json: { error: 'timeout' } })
  })

  it('a page of deeply nested unclosed tags gives up with timeout, and never blocks the server meanwhile', async () => {
    // <i>x<u>x… never closed: the parser's repair of unclosed tags is quadratic in their depth (#174).
    const nested = '<html><head><title>Oak sofa</title></head><body>' + '<i>x<u>x'.repeat(30_000) + '</body></html>'
    const deps = fakeDeps({ 'https://shop.example/nested': () => html(nested) })
    let ticks = 0
    const timer = setInterval(() => ticks++, 10)
    const started = performance.now()
    try {
      expect(await readLink({ url: 'https://shop.example/nested' }, IP, deps))
        .toEqual({ status: 504, json: { error: 'timeout' } })
    } finally {
      clearInterval(timer)
    }
    const elapsed = performance.now() - started
    expect(elapsed).toBeLessThan(6000)
    // The event loop kept running: other visitors' requests would have been served.
    expect(ticks).toBeGreaterThan(elapsed / 10 / 4)
  }, 120_000)

  it.each([undefined, null, 'https://shop.example/', {}, { url: 42 }])('returns invalid-url for the body %j', async (body) => {
    expect(await readLink(body, IP, fakeDeps({}))).toEqual({ status: 400, json: { error: 'invalid-url' } })
  })

  describe('main colour of the photo', () => {
    const PAGE = 'https://shop.example/p/1'
    const productPage = (photo: string) => () =>
      html(`<meta property="og:title" content="Sofá"><meta property="og:image" content="${photo}">`)
    const image = (bytes: Uint8Array): RawResponse =>
      ({ status: 200, contentType: 'image/png', body: chunks(bytes), discard: () => {} })
    const png = (width: number, height: number, background: string) =>
      sharp({ create: { width, height, channels: 3, background } }).png().toBuffer()

    it('a 10 × 10 PNG that is all #336699 gives #336699', async () => {
      const photo = await png(10, 10, '#336699')
      const deps = fakeDeps({ [PAGE]: productPage('/s.png'), 'https://shop.example/s.png': () => image(photo) })
      expect(await readLink({ url: PAGE }, IP, deps)).toEqual({
        status: 200,
        json: { name: 'Sofá', photoUrl: 'https://shop.example/s.png', templateGuess: 'sofa', colour: '#336699' },
      })
    })

    it('a photo of a red square on a white background gives red, not white', async () => {
      const red = await png(20, 20, '#cc0000')
      const photo = await sharp({ create: { width: 80, height: 80, channels: 3, background: '#ffffff' } })
        .composite([{ input: red, left: 30, top: 30 }]).png().toBuffer()
      const deps = fakeDeps({ [PAGE]: productPage('/s.png'), 'https://shop.example/s.png': () => image(photo) })
      expect((await readLink({ url: PAGE }, IP, deps)).json).toMatchObject({ colour: '#cc0000' })
    })

    it('a photoUrl that resolves to 127.0.0.1 is not fetched, and the product comes back without colour', async () => {
      const photo = await png(10, 10, '#336699')
      const fetched: string[] = []
      const pages: Record<string, () => RawResponse> = {
        [PAGE]: productPage('https://img.internal.example/s.png'),
        'https://img.internal.example/s.png': () => image(photo),
      }
      const deps = fakeDeps(pages, {
        lookup: async (host) => (host === 'img.internal.example' ? ['127.0.0.1'] : ['93.184.215.14']),
        fetchOnce: async (url) => {
          fetched.push(url.href)
          return pages[url.href]()
        },
      })
      const result = await readLink({ url: PAGE }, IP, deps)
      expect(result).toEqual({
        status: 200,
        json: { name: 'Sofá', photoUrl: 'https://img.internal.example/s.png', templateGuess: 'sofa' },
      })
      expect(fetched).toEqual([PAGE])
    })

    it('a photo that redirects to a private address is not fetched', async () => {
      const fetched: string[] = []
      const pages: Record<string, () => RawResponse> = {
        [PAGE]: productPage('/s.png'),
        'https://shop.example/s.png': () => ({ status: 302, location: 'http://10.0.0.5/s.png', body: chunks(), discard: () => {} }),
      }
      const deps = fakeDeps(pages, {
        fetchOnce: async (url) => {
          fetched.push(url.href)
          return pages[url.href]()
        },
      })
      expect((await readLink({ url: PAGE }, IP, deps)).json).not.toHaveProperty('colour')
      expect(fetched).toEqual([PAGE, 'https://shop.example/s.png'])
    })

    it('a 6 MB photo is not decoded, and the product comes back without colour', async () => {
      const small = await png(10, 10, '#336699')
      const big = new Uint8Array(6 * 1024 * 1024)
      big.set(small)
      expect(await photoColour(big)).toBe('#336699') // it would decode, so only the size limit stops it
      const deps = fakeDeps({ [PAGE]: productPage('/s.png'), 'https://shop.example/s.png': () => image(big) })
      const result = await readLink({ url: PAGE }, IP, deps)
      expect(result.status).toBe(200)
      expect(result.json).toMatchObject({ name: 'Sofá' })
      expect(result.json).not.toHaveProperty('colour')
    })

    it('a photo that is not an image comes back without colour, never an error', async () => {
      const deps = fakeDeps({ [PAGE]: productPage('/s.png'), 'https://shop.example/s.png': () => html('<html>oops</html>') })
      const result = await readLink({ url: PAGE }, IP, deps)
      expect(result).toEqual({
        status: 200,
        json: { name: 'Sofá', photoUrl: 'https://shop.example/s.png', templateGuess: 'sofa' },
      })
    })

    it('a photo that never answers comes back without colour after the timeout', async () => {
      const pages: Record<string, () => RawResponse> = { [PAGE]: productPage('/s.png') }
      const deps = fakeDeps(pages, {
        fetchOnce: async (url) => pages[url.href]?.() ?? new Promise<RawResponse>(() => {}),
        limits: { maxRedirects: 3, timeoutMs: 50, maxBytes: 1_000_000 },
      })
      const result = await readLink({ url: PAGE }, IP, deps)
      expect(result.status).toBe(200)
      expect(result.json).not.toHaveProperty('colour')
    })
  })
})

describe('reads in flight across all visitors (#142)', () => {
  /** A shop whose pages answer only once `open()` is called. */
  const heldShop = () => {
    let open!: () => void
    const gate = new Promise<void>((done) => (open = done))
    const fetchOnce: FetchOnce = async () => {
      await gate
      return html('<meta property="og:title" content="Sofa">')
    }
    return { fetchOnce, open }
  }

  it(`the ${MAX_READS_IN_FLIGHT + 1}th read at once, from any visitor, gets rate-limited; once one ends, the next goes ahead`, async () => {
    const { fetchOnce, open } = heldShop()
    const deps = fakeDeps({}, { fetchOnce })
    const running = Array.from({ length: MAX_READS_IN_FLIGHT }, (_, i) =>
      readLink({ url: `https://shop.example/p/${i}` }, `203.0.113.${i}`, deps))
    await new Promise((done) => setTimeout(done, 10))
    expect(READS_IN_FLIGHT.size()).toBe(MAX_READS_IN_FLIGHT)
    expect(await readLink({ url: 'https://shop.example/p/x' }, '198.51.100.9', deps))
      .toEqual({ status: 429, json: { error: 'rate-limited' } })

    open()
    for (const result of await Promise.all(running)) expect(result).toMatchObject({ status: 200, json: { name: 'Sofa' } })
    expect(READS_IN_FLIGHT.size()).toBe(0)
    expect(await readLink({ url: 'https://shop.example/p/x' }, '198.51.100.9', deps))
      .toMatchObject({ status: 200, json: { name: 'Sofa' } })
  })

  it('a read turned away for load does not count against the visitor, and every outcome frees its slot', async () => {
    const inFlight = createInFlightLimit(1)
    const allow = createRateLimiter(1, 60_000, () => 0)
    const { fetchOnce, open } = heldShop()
    const deps = fakeDeps({}, { fetchOnce, inFlight, allow })
    const first = readLink({ url: 'https://shop.example/p/1' }, '203.0.113.1', deps)
    await new Promise((done) => setTimeout(done, 10))
    expect((await readLink({ url: 'https://shop.example/p/2' }, IP, deps)).json).toEqual({ error: 'rate-limited' })
    expect(allow.size(IP)).toBe(0)
    open()
    await first
    expect(inFlight.size()).toBe(0)

    // Refused by the visitor's own limit, an invalid URL and a fetch error all give the slot back.
    expect((await readLink({ url: 'ftp://x/' }, IP, deps)).json).toEqual({ error: 'invalid-url' })
    expect((await readLink({ url: 'ftp://x/' }, IP, deps)).json).toEqual({ error: 'rate-limited' })
    expect(inFlight.size()).toBe(0)
    const failing = fakeDeps({}, { inFlight, fetchOnce: async () => { throw new Error('reset') } })
    expect((await readLink({ url: 'https://shop.example/p/3' }, IP, failing)).json).toEqual({ error: 'fetch-failed' })
    expect(inFlight.size()).toBe(0)
  })
})

describe('one visitor’s share of the reads (#330)', () => {
  const PRODUCT = '<meta property="og:title" content="Sofa">'
  const RATE_LIMITED = { status: 429, json: { error: 'rate-limited' } }

  /** `slow.example` answers only once `open()` is called; every other shop answers at once. */
  const slowShop = () => {
    let open!: () => void
    const gate = new Promise<void>((done) => (open = done))
    const fetchOnce: FetchOnce = async (url) => {
      if (url.hostname === 'slow.example') await gate
      return html(PRODUCT)
    }
    return { fetchOnce, open }
  }

  it('one client with 4 slow reads in flight does not stop another client from reading', async () => {
    const { fetchOnce, open } = slowShop()
    const deps = fakeDeps({}, { fetchOnce, inFlight: createInFlightLimit(MAX_READS_IN_FLIGHT) })
    const slow = Array.from({ length: 4 }, (_, i) => readLink({ url: `https://slow.example/${i}` }, '203.0.113.1', deps))
    try {
      expect(await readLink({ url: 'https://shop.example/p/1' }, '198.51.100.9', deps))
        .toMatchObject({ status: 200, json: { name: 'Sofa' } })
    } finally {
      open()
    }
    const [first, ...rest] = await Promise.all(slow)
    expect(first).toMatchObject({ status: 200, json: { name: 'Sofa' } })
    expect(rest).toEqual([RATE_LIMITED, RATE_LIMITED, RATE_LIMITED])
  })

  it('a second read at once from the same IPv6 /64 is refused without counting, and goes ahead once the first ends', async () => {
    const { fetchOnce, open } = slowShop()
    const allow = createRateLimiter()
    const inFlight = createInFlightLimit(MAX_READS_IN_FLIGHT)
    const deps = fakeDeps({}, { fetchOnce, inFlight, allow })
    const first = readLink({ url: 'https://slow.example/1' }, '2a01:4f8:1:2::1', deps)
    const second = await readLink({ url: 'https://shop.example/p/1' }, '2a01:4f8:1:2::2', deps)
    open()
    await first
    expect(second).toEqual(RATE_LIMITED)
    expect(allow.size('2a01:4f8:1:2::1')).toBe(1)
    expect(inFlight.size()).toBe(0)
    expect(await readLink({ url: 'https://shop.example/p/1' }, '2a01:4f8:1:2::2', deps)).toMatchObject({ status: 200 })
  })
})

describe('one deadline for the whole read (#330)', () => {
  const PAGE = 'https://shop.example/p/1'
  const timed = async (deps: ReadLinkDeps) => {
    const started = performance.now()
    const result = await readLink({ url: PAGE }, IP, deps)
    return { result, elapsed: performance.now() - started }
  }

  it('the photo gets only the time the page left, and the product comes back without colour', async () => {
    const fetched: string[] = []
    const deps = fakeDeps({}, {
      deadlineMs: 2000,
      limits: { maxRedirects: 3, timeoutMs: 4000, maxBytes: 1_000_000 },
      fetchOnce: async (url) => {
        fetched.push(url.pathname)
        if (url.pathname === '/s.png') return new Promise<RawResponse>(() => {})
        return html('<meta property="og:title" content="Sofa"><meta property="og:image" content="/s.png">')
      },
    })
    const { result, elapsed } = await timed(deps)
    expect(fetched).toEqual(['/p/1', '/s.png'])
    expect(result).toEqual({
      status: 200, json: { name: 'Sofa', photoUrl: 'https://shop.example/s.png', templateGuess: 'sofa' },
    })
    expect(elapsed).toBeLessThan(3500)
  }, 15_000)

  it('reading the product stops at the deadline, before its own 3 seconds are up', async () => {
    const nested = '<html><head><title>Oak sofa</title></head><body>' + '<i>x<u>x'.repeat(30_000) + '</body></html>'
    const { result, elapsed } = await timed(fakeDeps({ [PAGE]: () => html(nested) }, { deadlineMs: 500 }))
    expect(result).toEqual({ status: 504, json: { error: 'timeout' } })
    expect(elapsed).toBeLessThan(2500)
  }, 15_000)
})
