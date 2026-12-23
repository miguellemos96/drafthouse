// Code-made textures for furniture surfaces, drawn on a canvas in shades of grey: the part's colour multiplies
// them, as floors do (see floor-textures.ts). Wood is grain lines that wobble slowly along the board, from value
// noise on a wrapped lattice so the pattern tiles without a seam. Fabric is a fine weave used as a bump map, so
// it reads as soft shading and not as a pattern. Each is drawn once and shared. Parts take UVs in cm (see
// src/model/surfaces.ts), so `repeat` sets the pattern's real size.
import * as THREE from 'three'
import { SURFACE_REPEAT_CM, type Surface } from '../model/surfaces.ts'

const WOOD_SIZE = 512 // canvas pixels for 100 × 30 cm
const FABRIC_SIZE = 64 // canvas pixels for 2 × 2 cm

/** A repeatable random number from 0 to 1, the same every time for the same seed. */
const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

/** Smooth value noise on an `nx` × `ny` lattice that wraps, so it tiles across the canvas edges. */
const wrappedNoise = (nx: number, ny: number, seed: number) => {
  const random = seeded(seed)
  const lattice = Array.from({ length: nx * ny }, random)
  const at = (i: number, j: number) => lattice[((j % ny) + ny) % ny * nx + (((i % nx) + nx) % nx)]
  const smooth = (t: number) => t * t * (3 - 2 * t)
  // u and v from 0 to 1 across the tile.
  return (u: number, v: number) => {
    const x = u * nx
    const y = v * ny
    const i = Math.floor(x)
    const j = Math.floor(y)
    const fx = smooth(x - i)
    const fy = smooth(y - j)
    const top = at(i, j) + (at(i + 1, j) - at(i, j)) * fx
    const bottom = at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * fx
    return top + (bottom - top) * fy
  }
}

/** Wood grain: lines along u, warped by coarse noise along the board and finer noise across it. */
const drawWood = (g: CanvasRenderingContext2D, size: number) => {
  const warp = wrappedNoise(3, 6, 11)
  const streaks = wrappedNoise(2, 5, 23)
  const lines = 24 // lines across the 30 cm repeat: one about every 1.25 cm
  const image = g.createImageData(size, size)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const u = px / size
      const v = py / size
      const ring = Math.sin(2 * Math.PI * (v * lines + warp(u, v) * 2.5))
      const line = Math.pow((ring + 1) / 2, 6) // thin darker lines
      const streak = streaks(u, v)
      const grey = 245 - line * 40 - streak * 22
      const k = (py * size + px) * 4
      image.data[k] = image.data[k + 1] = image.data[k + 2] = grey
      image.data[k + 3] = 255
    }
  }
  g.putImageData(image, 0, 0)
}

/** Fabric weave: a plain over-under weave of threads, 8 each way across the 2 cm repeat, in greys for a bump map. */
const drawFabric = (g: CanvasRenderingContext2D, size: number) => {
  const threads = 8
  const cell = size / threads
  const image = g.createImageData(size, size)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const i = Math.floor(px / cell)
      const j = Math.floor(py / cell)
      const over = (i + j) % 2 === 0
      // Each crossing is raised in the middle and falls to the gaps between threads.
      const along = over ? (px % cell) / cell : (py % cell) / cell
      const across = over ? (py % cell) / cell : (px % cell) / cell
      const height = Math.sin(Math.PI * along) * 0.6 + Math.sin(Math.PI * across) * 0.4
      const grey = 120 + height * 120
      const k = (py * size + px) * 4
      image.data[k] = image.data[k + 1] = image.data[k + 2] = grey
      image.data[k + 3] = 255
    }
  }
  g.putImageData(image, 0, 0)
}

const PATTERNS: Record<Surface, { size: number; draw: (g: CanvasRenderingContext2D, size: number) => void; colour: boolean }> = {
  wood: { size: WOOD_SIZE, draw: drawWood, colour: true },
  fabric: { size: FABRIC_SIZE, draw: drawFabric, colour: false },
}

const cache = new Map<Surface, THREE.Texture | null>()

/**
 * The texture for a surface: wood's is a colour map, fabric's a bump map. `null` where there's no canvas to
 * draw on, as in unit tests.
 */
export const surfaceTexture = (surface: Surface): THREE.Texture | null => {
  if (cache.has(surface)) return cache.get(surface)!
  const pattern = PATTERNS[surface]
  let texture: THREE.Texture | null = null
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = pattern.size
    const g = canvas.getContext('2d')
    if (g) {
      pattern.draw(g, pattern.size)
      texture = new THREE.CanvasTexture(canvas)
      if (pattern.colour) texture.colorSpace = THREE.SRGBColorSpace
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping
      const { u, v } = SURFACE_REPEAT_CM[surface]
      texture.repeat.set(1 / u, 1 / v)
    }
  }
  cache.set(surface, texture)
  return texture
}
