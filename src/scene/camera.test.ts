import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { createCameraRig } from './camera.ts'

/** Just enough of a canvas for OrbitControls to attach its listeners to. */
const fakeCanvas = () => {
  const listen = { addEventListener: () => {}, removeEventListener: () => {} }
  return { ...listen, ownerDocument: listen, style: {}, clientWidth: 1280, clientHeight: 720 } as unknown as HTMLElement
}

/**
 * Lets go of an orbit drag and draws frames `ms` apart, the way main.ts does: `rig.update(now)`, then
 * `controls.update()`. Returns how long, in ms, the camera kept moving.
 */
const glide = (ms: number) => {
  const rig = createCameraRig(fakeCanvas(), new THREE.Group())
  let now = 0
  rig.update(now)
  rig.controls.update()
  rig.controls.rotateLeft(0.5) // what a drag leaves for the damping to run out
  for (;;) {
    now += ms
    rig.update(now)
    if (!rig.controls.update()) return now
    if (now > 60_000) throw new Error('the camera never stopped')
  }
}

describe('camera damping (#229)', () => {
  it('glides for a moment after an orbit, then stops', () => {
    const time = glide(1000 / 60)
    expect(time).toBeGreaterThan(1000)
    expect(time).toBeLessThan(6000)
  })

  it('stops as soon at a low frame rate as at 60 frames a second', () => {
    const fast = glide(1000 / 60)
    for (const ms of [50, 100]) expect(Math.abs(glide(ms) - fast)).toBeLessThan(1000)
  })
})
