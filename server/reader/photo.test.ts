import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { MAX_INPUT_PIXELS, photoColour } from './photo.ts'

const solid = (format: 'png' | 'jpeg' | 'webp' | 'gif', hex: string) =>
  sharp({ create: { width: 10, height: 10, channels: 3, background: hex } })[format]({ quality: 100 } as never).toBuffer()

/** A red square in the middle of a white image, as a PNG. */
const redOnWhite = async () => {
  const red = await sharp({ create: { width: 30, height: 30, channels: 3, background: '#cc0000' } }).png().toBuffer()
  return sharp({ create: { width: 100, height: 100, channels: 3, background: '#ffffff' } })
    .composite([{ input: red, left: 35, top: 35 }]).png().toBuffer()
}

const near = (hex: string | undefined, expected: string, tolerance: number) => {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/)
  for (const i of [1, 3, 5]) {
    expect(Math.abs(parseInt(hex!.slice(i, i + 2), 16) - parseInt(expected.slice(i, i + 2), 16)))
      .toBeLessThanOrEqual(tolerance)
  }
}

describe('photoColour', () => {
  it('decodes a PNG', async () => {
    expect(await photoColour(await solid('png', '#336699'))).toBe('#336699')
  })

  it('decodes a JPEG', async () => {
    near(await photoColour(await solid('jpeg', '#336699')), '#336699', 8)
  })

  it('decodes a WebP', async () => {
    near(await photoColour(await solid('webp', '#336699')), '#336699', 8)
  })

  it('a red square on a white background gives red', async () => {
    expect(await photoColour(await redOnWhite())).toBe('#cc0000')
  })

  it('returns undefined for formats other than JPEG, PNG and WebP', async () => {
    expect(await photoColour(await solid('gif', '#336699'))).toBeUndefined()
    expect(await photoColour(new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"/>'))).toBeUndefined()
  })

  it('returns undefined for bytes that are not an image', async () => {
    expect(await photoColour(new TextEncoder().encode('<html>not a photo</html>'))).toBeUndefined()
    expect(await photoColour(new Uint8Array())).toBeUndefined()
  })
})

describe('photoColour limits (#142)', () => {
  it('refuses an image above the pixel limit, but decodes a large product photo', async () => {
    const side = Math.ceil(Math.sqrt(MAX_INPUT_PIXELS)) + 1
    const huge = await sharp({ create: { width: side, height: side, channels: 3, background: '#336699' } }).png().toBuffer()
    expect(await photoColour(huge)).toBeUndefined()
    const large = await sharp({ create: { width: 3000, height: 3000, channels: 3, background: '#336699' } }).png().toBuffer()
    expect(await photoColour(large)).toBe('#336699')
  })

  it('a decompression bomb (a tiny file of 50 megapixels) is refused', async () => {
    const bomb = await sharp({ create: { width: 10_000, height: 5_000, channels: 3, background: '#000000' } }).png().toBuffer()
    expect(bomb.byteLength).toBeLessThan(1024 * 1024)
    expect(await photoColour(bomb)).toBeUndefined()
  })

  it('sharp runs one thread per image and keeps no cache', () => {
    expect(sharp.concurrency()).toBe(1)
    expect(sharp.cache()).toMatchObject({ memory: { max: 0 }, files: { max: 0 }, items: { max: 0 } })
  })
})

describe('photoColour memory (#328)', () => {
  const flat = (side: number, channels: 3 | 4) =>
    sharp({ create: { width: side, height: side, channels, background: '#336699' } })

  // Within the pixel limit and far below the 5 MB download limit, so only the byte budget stops them.
  const expectRefused = async (photo: Buffer) => {
    expect(photo.byteLength).toBeLessThan(1024 * 1024)
    expect(await photoColour(photo)).toBeUndefined()
  }

  it('refuses a small file of 4096 × 4096 16-bit RGBA pixels', async () => {
    const photo = await flat(4096, 4).toColourspace('rgb16').png().toBuffer()
    expect(await sharp(photo).metadata()).toMatchObject({ depth: 'ushort', channels: 4, isProgressive: false })
    await expectRefused(photo)
  }, 30_000)

  it('refuses an interlaced one, in 16-bit and in 8-bit', async () => {
    const deep = await flat(4096, 4).toColourspace('rgb16').png({ progressive: true }).toBuffer()
    expect(await sharp(deep).metadata()).toMatchObject({ depth: 'ushort', channels: 4, isProgressive: true })
    await expectRefused(deep)
    await expectRefused(await flat(4096, 3).png({ progressive: true }).toBuffer())
  }, 30_000)

  it('still decodes a 4096 × 4096 8-bit RGBA photo, a large progressive JPEG and a small 16-bit PNG', async () => {
    expect(await photoColour(await flat(4096, 4).png().toBuffer())).toBe('#336699')
    near(await photoColour(await flat(3000, 3).jpeg({ progressive: true }).toBuffer()), '#336699', 8)
    expect(await photoColour(await flat(500, 4).toColourspace('rgb16').png({ progressive: true }).toBuffer())).toBe('#336699')
  }, 30_000)

  it('decodes one photo at a time, and a photo that fails does not hold up the next', async () => {
    const photo = await flat(1500, 3).png().toBuffer()
    const broken = photo.subarray(0, photo.byteLength / 2)
    let most = 0
    const count = () => { most = Math.max(most, sharp.counters().process + sharp.counters().queue) }
    sharp.queue.on('change', count)
    try {
      const colours = await Promise.all([photo, broken, photo, photo].map(photoColour))
      expect(colours).toEqual(['#336699', undefined, '#336699', '#336699'])
    } finally {
      sharp.queue.off('change', count)
    }
    expect(most).toBe(1)
  })
})

describe('photoColour formats (#329)', () => {
  const red = () => sharp({ create: { width: 10, height: 10, channels: 3, background: '#cc0000' } })
  const svg = async () =>
    Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="#cc0000"/></svg>')

  // Real images that libvips can open, so only a blocked loader makes metadata() itself fail.
  it.each([
    ['SVG', svg],
    ['GIF', () => red().gif().toBuffer()],
    ['TIFF', () => red().tiff().toBuffer()],
    ['AVIF', () => red().avif().toBuffer()],
  ])('never opens a valid %s, not even to read its size', async (_name, make) => {
    const bytes = await make()
    await expect(sharp(bytes).metadata()).rejects.toThrow('unsupported image format')
    expect(await photoColour(bytes)).toBeUndefined()
  })

  it.each(['jpeg', 'png', 'webp'] as const)('still opens a %s', async (format) => {
    expect((await sharp(await solid(format, '#336699')).metadata()).format).toBe(format)
  })
})
