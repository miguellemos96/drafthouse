// Rounded and chamfered edges, as drawn (#145).
import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { templateIds, templates } from '../model/templates.ts'
import { box, edged, EDGES, made, type Edge } from '../model/toolkit.ts'
import { partGeometry, writeSurfaceUvs } from './items.ts'

const boundsOf = (geometry: THREE.BufferGeometry) => new THREE.Box3().setFromBufferAttribute(geometry.getAttribute('position') as THREE.BufferAttribute)

describe('rounded edges', () => {
  it.each(Object.keys(EDGES) as Edge[])('draws a %s at its real size, with its radius and segments', (edge) => {
    const part = edged(edge, box(0, 0, 0, 80, 20, 45))
    const geometry = partGeometry(part) as RoundedBoxGeometry
    expect(geometry).toBeInstanceOf(RoundedBoxGeometry)
    expect(geometry.parameters).toMatchObject({ width: 80, height: 20, depth: 45, radius: part.radius, segments: part.segments })
    const sides = 2 * part.segments! + 1
    expect(geometry.getAttribute('position').count / 3).toBe(12 * sides ** 2)
  })

  it('draws every part of every template exactly the size of the part', () => {
    for (const id of templateIds) {
      for (const size of [templates[id].defaultSize, { width: 10, depth: 300, height: 17 }]) {
        for (const part of templates[id].parts(size)) {
          const { min, max } = boundsOf(partGeometry(part))
          const half = [part.size.width / 2, part.size.height / 2, part.size.depth / 2]
          max.toArray().forEach((value, axis) => expect(value).toBeCloseTo(half[axis], 3))
          min.toArray().forEach((value, axis) => expect(value).toBeCloseTo(-half[axis], 3))
        }
      }
    }
  })

  it('never smears the texture across a rounded edge', () => {
    for (const edge of Object.keys(EDGES) as Edge[]) {
      const [part] = made('wood', [edged(edge, box(0, 0, 0, 160, 30, 90))])
      const geometry = partGeometry(part)
      writeSurfaceUvs(geometry, part)
      const position = geometry.getAttribute('position')
      const uv = geometry.getAttribute('uv')
      for (let i = 0; i < position.count; i++) {
        const j = i % 3 === 2 ? i - 2 : i + 1
        const onPart = new THREE.Vector3().fromBufferAttribute(position, i).distanceTo(new THREE.Vector3().fromBufferAttribute(position, j))
        const onTexture = Math.hypot(uv.getX(i) - uv.getX(j), uv.getY(i) - uv.getY(j))
        // Laying a rounded corner on the sharp one stretches it 3 times at its tip, and less everywhere else.
        expect(onTexture).toBeLessThanOrEqual(onPart * 3)
      }
    }
  })
})
