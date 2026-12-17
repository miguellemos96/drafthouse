import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import type { Item } from '../model/item.ts'
import { createSelectionView } from './selection.ts'

const sofa = (changes: Partial<Item> = {}): Item => ({
  id: 'sofa',
  name: 'Sofa',
  templateId: 'sofa',
  size: { width: 210, depth: 95, height: 83 },
  colour: '#5b7083',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  ...changes,
})

// The KIVIK sofa, chaise-left: the main seat x −140…140, z −81.5…13.5 and the chaise x −140…−50, z −81.5…81.5.
const kivik = sofa({
  size: { width: 280, depth: 163, height: 83 },
  layout: 'chaise-left',
  measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
})

/** The outline's line pieces, in the selected item's own frame, as sorted "x,z – x,z" strings. */
const outlineOf = (item: Item): string[] => {
  const scene = new THREE.Scene()
  createSelectionView(scene).show(item)
  const outline = scene.children[0].children.find((child) => child instanceof THREE.LineSegments) as THREE.LineSegments
  const position = outline.geometry.getAttribute('position')
  const pieces: string[] = []
  for (let i = 0; i < position.count; i += 2) {
    const ends = [i, i + 1].map((k) => `${position.getX(k)},${position.getZ(k)}`).sort()
    pieces.push(ends.join(' – '))
  }
  return pieces.sort()
}

describe('the selection outline', () => {
  it('outlines a plain sofa as its box', () => {
    expect(outlineOf(sofa())).toEqual(['-105,-47.5 – -105,47.5', '-105,-47.5 – 105,-47.5', '-105,47.5 – 105,47.5', '105,-47.5 – 105,47.5'])
  })

  it('follows the L of a sofa with a chaise longue, leaving the empty corner out', () => {
    expect(outlineOf(kivik)).toEqual(
      [
        '-140,-81.5 – 140,-81.5',
        '140,-81.5 – 140,13.5',
        '-50,13.5 – 140,13.5',
        '-50,13.5 – -50,81.5',
        '-140,81.5 – -50,81.5',
        '-140,-81.5 – -140,81.5',
      ].sort(),
    )
  })

  it('redraws when the layout changes but the size does not', () => {
    const scene = new THREE.Scene()
    const view = createSelectionView(scene)
    view.show(kivik)
    view.show({ ...kivik, layout: 'chaise-right' })
    const outline = scene.children[0].children.find((child) => child instanceof THREE.LineSegments) as THREE.LineSegments
    const xs = Array.from({ length: outline.geometry.getAttribute('position').count }, (_, k) => outline.geometry.getAttribute('position').getX(k))
    expect(xs).toContain(50)
    expect(xs).not.toContain(-50)
  })
})
