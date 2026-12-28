// A cylinder lying along X or Z, such as the roll on a classic sofa's arm (#119), is exactly its part's size.
import { expect, it } from 'vitest'
import { roll } from '../model/toolkit.ts'
import { partGeometry } from './items.ts'

it.each(['x', 'z'] as const)('a roll along %s runs its whole length, with its diameter across', (axis) => {
  const [part] = axis === 'x' ? roll('x', -40, 40, 62, 0, 20, 18) : roll('z', 0, 20, 62, -40, 40, 18)
  expect(part.size).toEqual(axis === 'x' ? { width: 80, depth: 18, height: 18 } : { width: 18, depth: 80, height: 18 })
  expect(part.center.y + part.size.height / 2).toBe(62)
  const geometry = partGeometry(part)
  geometry.computeBoundingBox()
  const { min, max } = geometry.boundingBox!
  expect(max.x - min.x).toBeCloseTo(part.size.width)
  expect(max.y - min.y).toBeCloseTo(part.size.height)
  expect(max.z - min.z).toBeCloseTo(part.size.depth)
})
