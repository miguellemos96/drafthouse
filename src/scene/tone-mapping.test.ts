import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { createCornerHandles } from './corner-handles.ts'
import { createSelectionView } from './selection.ts'
import { createSnapGuides } from './snap-guides.ts'
import { withToneCurve } from './tone-mapping.ts'

describe('the tone curve', () => {
  it('replaces the empty CustomToneMapping of the installed three.js', () => {
    const before = THREE.ShaderChunk.tonemapping_pars_fragment
    const after = withToneCurve(before)
    expect(after).not.toBe(before)
    expect(after.match(/vec3 CustomToneMapping\(/g)).toHaveLength(1)
    expect(after).not.toContain('vec3 CustomToneMapping( vec3 color ) { return color; }')
  })

  it('fails loudly when three.js no longer has that function', () => {
    expect(() => withToneCurve('vec3 CustomToneMapping( vec3 c ) { return c; }')).toThrow('CustomToneMapping')
  })

  it('leaves the selection, the corner handles and the snap guides out', () => {
    const scene = new THREE.Scene()
    createSelectionView(scene)
    createCornerHandles(scene, 0x2f80ed).show([{ x: 0, y: 0 }])
    createSnapGuides(scene).show([{ a: { x: 0, z: 0 }, b: { x: 100, z: 0 } }])
    const toneMapped: boolean[] = []
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line) toneMapped.push(object.material.toneMapped)
    })
    expect(toneMapped).toEqual([false, false, false, false, false])
  })
})
