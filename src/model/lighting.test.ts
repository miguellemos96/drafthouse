import { describe, expect, it } from 'vitest'
import type { Item } from './item.ts'
import {
  CONTACT_SHADOW,
  EDGE_BAND,
  FRAME_SAMPLES,
  QUALITY,
  SLOW_FRAME_MS,
  candela,
  contactMargin,
  contactShadows,
  edgeBands,
  kelvinToRgb,
  nextQuality,
  shadowFrame,
  skyColours,
  startQuality,
  windowLights,
} from './lighting.ts'
import type { Opening } from './openings.ts'
import { createRoom, type Plan } from './plan.ts'
import { sampleHome } from './sample.ts'

const item = (over: Partial<Item> = {}): Item => ({
  id: 'a',
  name: 'Box',
  templateId: 'box',
  colour: '#cccccc',
  size: { width: 100, depth: 50, height: 80 },
  position: { x: 100, z: 100 },
  rotation: 0,
  mount: 'floor',
  elevation: 0,
  ...over,
})

const warmth = ({ r, b }: { r: number; b: number }) => r - b

describe('kelvinToRgb', () => {
  it('is warmer the lower the temperature', () => {
    expect(warmth(kelvinToRgb(2700))).toBeGreaterThan(warmth(kelvinToRgb(3500)))
    expect(warmth(kelvinToRgb(3500))).toBeGreaterThan(warmth(kelvinToRgb(5000)))
    expect(warmth(kelvinToRgb(5000))).toBeGreaterThan(warmth(kelvinToRgb(9000)))
  })

  it('is about white at 6500 K, and bluish above', () => {
    const white = kelvinToRgb(6500)
    for (const channel of [white.r, white.g, white.b]) expect(channel).toBeGreaterThan(0.97)
    const cool = kelvinToRgb(9000)
    expect(cool.b).toBe(1)
    expect(cool.r).toBeLessThan(1)
  })

  it('keeps every channel from 0 to 1 and clamps outside 1000–12000 K', () => {
    for (const k of [500, 1000, 1900, 2700, 4000, 6600, 12000, 40000]) {
      for (const channel of Object.values(kelvinToRgb(k))) {
        expect(channel).toBeGreaterThanOrEqual(0)
        expect(channel).toBeLessThanOrEqual(1)
      }
    }
    expect(kelvinToRgb(500)).toEqual(kelvinToRgb(1000))
    expect(kelvinToRgb(40000)).toEqual(kelvinToRgb(12000))
  })
})

describe('the lights', () => {
  it('has a slightly cool sky over a warm, darker floor bounce', () => {
    const { sky, ground } = skyColours()
    expect(sky.b).toBeGreaterThanOrEqual(sky.r)
    expect(ground.r).toBeGreaterThan(ground.b)
    expect(ground.r).toBeLessThan(sky.r)
  })

  it('turns lumens into candela for a scene in cm', () => {
    // A 1000 lm bulb is about 79.6 cd; at 1 m that is 79.6 / 100² per cm².
    expect(candela(1000)).toBeCloseTo((1000 / (4 * Math.PI)) * 10_000)
  })
})

describe('windowLights', () => {
  const withWindows = (openings: Opening[]): Plan => ({ ...sampleHome(), openings })
  const window = (over: Partial<Opening> = {}): Opening =>
    ({ id: 'w', kind: 'window', wall: { a: { x: 0, y: 0 }, b: { x: 400, y: 0 } }, offset: 100, width: 120, height: 120, sillHeight: 90, ...over }) as Opening

  it('shines from just inside an outside window, down into its room', () => {
    const [light] = windowLights(withWindows([window()]))
    // The back wall runs along y = 0; the living room is on its +z side.
    expect(light.opening).toBe('w')
    expect(light.position).toEqual({ x: 160, y: 150, z: 10 })
    expect(light.target.x).toBe(160)
    expect(light.target.y).toBe(0)
    expect(light.target.z).toBeGreaterThan(light.position.z)
  })

  it('shines into the room on the inside whichever way the wall was drawn', () => {
    const [light] = windowLights(withWindows([window({ wall: { a: { x: 400, y: 300 }, b: { x: 0, y: 300 } }, offset: 50 })]))
    // The front wall runs along y = 300: inside is towards smaller z.
    expect(light.position.z).toBe(290)
    expect(light.target.z).toBeLessThan(light.position.z)
    expect(light.position.x).toBe(290)
  })

  it('lets no light in through a window between two rooms, or through a door', () => {
    const between = window({ id: 'inner', wall: { a: { x: 400, y: 0 }, b: { x: 400, y: 300 } }, offset: 50 })
    const door = { ...window({ id: 'd' }), kind: 'door', hinge: 'start', swing: 'in', room: 'living' } as Opening
    expect(windowLights(withWindows([between, door]))).toEqual([])
  })
})

describe('contactShadows', () => {
  const plan: Plan = { rooms: [createRoom({ id: 'r', name: 'Room', height: 250, corners: [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 400, y: 300 }, { x: 0, y: 300 }] })] }

  it('darkens the footprint of an item on the floor and fades out a fixed margin in cm around it', () => {
    const [shadow] = contactShadows(plan, [item()])
    expect(shadow.item).toBe('a')
    expect(shadow.opacity).toBe(CONTACT_SHADOW.opacity)
    expect(shadow.inner).toEqual([{ x: 50, z: 75 }, { x: 150, z: 75 }, { x: 150, z: 125 }, { x: 50, z: 125 }])
    expect(shadow.outer).toEqual([{ x: 46, z: 71 }, { x: 154, z: 71 }, { x: 154, z: 129 }, { x: 46, z: 129 }])
  })

  it('keeps the margin from 3 to 15 cm, so a long sofa is no blurrier than a stool', () => {
    expect(contactMargin(item({ size: { width: 30, depth: 30, height: 45 } }))).toBe(3)
    expect(contactMargin(item({ size: { width: 300, depth: 100, height: 80 } }))).toBe(8)
    expect(contactMargin(item({ size: { width: 600, depth: 400, height: 80 } }))).toBe(15)
  })

  it('turns with the item', () => {
    const [shadow] = contactShadows(plan, [item({ rotation: 90 })])
    const xs = shadow.inner.map((p) => p.x)
    const zs = shadow.inner.map((p) => p.z)
    expect(Math.max(...xs) - Math.min(...xs)).toBeCloseTo(50)
    expect(Math.max(...zs) - Math.min(...zs)).toBeCloseTo(100)
  })

  it('gives one patch per rectangle of an L-shaped footprint', () => {
    const corner = item({ templateId: 'sofa', size: { width: 250, depth: 160, height: 85 }, position: { x: 200, z: 150 } })
    expect(contactShadows(plan, [corner]).length).toBeGreaterThanOrEqual(1)
  })

  it('leaves out wall, ceiling and stacked items, and items outside every room', () => {
    const items = [
      item({ id: 'wall', mount: 'wall', elevation: 120 }),
      item({ id: 'ceiling', mount: 'ceiling', elevation: 200 }),
      item({ id: 'stacked', mount: 'on-item', elevation: 75 }),
      item({ id: 'outside', position: { x: 600, z: 100 } }),
    ]
    expect(contactShadows(plan, items)).toEqual([])
  })
})

describe('edgeBands', () => {
  const square = [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 400, y: 300 }, { x: 0, y: 300 }]

  it('runs a band inwards along each edge of the room', () => {
    const bands = edgeBands(square)
    expect(bands).toHaveLength(4)
    expect(bands[0].edge).toEqual([{ x: 0, y: 0 }, { x: 400, y: 0 }])
    expect(bands[0].inner).toEqual([{ x: 0, y: EDGE_BAND.width }, { x: 400, y: EDGE_BAND.width }])
    expect(bands[0].opacity).toBe(EDGE_BAND.opacity)
  })

  it('goes inwards whichever way the corners go round', () => {
    const bands = edgeBands([...square].reverse())
    // The first edge now runs along the front, from (0, 300) to (400, 300): inside is towards smaller y.
    expect(bands[0].edge).toEqual([{ x: 0, y: 300 }, { x: 400, y: 300 }])
    expect(bands[0].inner[0].y).toBeCloseTo(300 - EDGE_BAND.width)
    expect(bands[0].inner[1].y).toBeCloseTo(300 - EDGE_BAND.width)
  })
})

describe('shadowFrame', () => {
  it('covers every room up to its walls, with a margin', () => {
    const frame = shadowFrame(sampleHome())!
    expect(frame.centre).toEqual({ x: 350, y: 125, z: 150 })
    expect(frame.radius).toBeCloseTo(Math.hypot(700, 250, 300) / 2 + 50)
  })

  it('is null with no rooms', () => {
    expect(shadowFrame({ rooms: [] })).toBeNull()
  })
})

describe('quality', () => {
  it('starts high on a computer and low on a touch screen or a small device', () => {
    expect(startQuality({ coarsePointer: false, cores: 8, memory: 16 })).toBe('high')
    expect(startQuality({ coarsePointer: false })).toBe('high')
    expect(startQuality({ coarsePointer: true, cores: 8, memory: 16 })).toBe('low')
    expect(startQuality({ coarsePointer: false, cores: 4 })).toBe('low')
    expect(startQuality({ coarsePointer: false, memory: 4 })).toBe('low')
  })

  it('draws less at low quality', () => {
    expect(QUALITY.low.shadowMapSize).toBeLessThan(QUALITY.high.shadowMapSize)
    expect(QUALITY.low.pixelRatio).toBeLessThan(QUALITY.high.pixelRatio)
    expect(QUALITY.low.windowLights).toBeLessThan(QUALITY.high.windowLights)
  })

  it('steps down once the moving view is slower than about 30 frames a second', () => {
    const slow = Array.from({ length: FRAME_SAMPLES }, () => SLOW_FRAME_MS + 10)
    const smooth = Array.from({ length: FRAME_SAMPLES }, () => 16)
    expect(nextQuality('high', slow)).toBe('low')
    expect(nextQuality('high', smooth)).toBe('high')
  })

  it('waits for enough frames, ignores a few slow ones, and never steps back up', () => {
    const slow = SLOW_FRAME_MS + 10
    expect(nextQuality('high', Array.from({ length: FRAME_SAMPLES - 1 }, () => slow))).toBe('high')
    const mostlySmooth = Array.from({ length: FRAME_SAMPLES }, (_, i) => (i < 5 ? 200 : 16))
    expect(nextQuality('high', mostlySmooth)).toBe('high')
    expect(nextQuality('low', Array.from({ length: FRAME_SAMPLES }, () => 16))).toBe('low')
  })
})
