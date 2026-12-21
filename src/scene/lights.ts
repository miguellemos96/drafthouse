// The lights of the soft architectural look (src/model/lighting.ts): a cool sky over a warm floor bounce, a warm
// sun that casts the soft shadows, and a fixed pool of warm spot lights for the windows. The pool never grows or
// shrinks, so materials never recompile while editing: a light with no window is turned off.
// The sun's shadow is drawn again only when asked (`redrawShadow`), never on a camera move.
import * as THREE from 'three'
import { LIGHTING, QUALITY, candela, kelvinToRgb, shadowFrame, skyColours, windowLights, type Quality, type Rgb } from '../model/lighting.ts'
import type { Plan } from '../model/plan.ts'

const colour = ({ r, g, b }: Rgb) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace)

export type Lights = {
  sun: THREE.DirectionalLight
  windows: THREE.SpotLight[]
  /** Fits the sun's shadow to the plan's rooms, gives the windows their lights, and redraws the shadow. */
  place: (plan: Plan) => void
  /** Draws the sun's shadow again at the next frame: the home changed, or a wall faded. */
  redrawShadow: () => void
  /** Sets the shadow's sharpness and how many windows light up. */
  setQuality: (quality: Quality) => void
}

export const createLights = (scene: THREE.Scene, quality: Quality): Lights => {
  const { sky, ground } = skyColours()
  scene.add(new THREE.HemisphereLight(colour(sky), colour(ground), LIGHTING.sky.intensity))

  const sun = new THREE.DirectionalLight(colour(kelvinToRgb(LIGHTING.sun.kelvin)), LIGHTING.sun.intensity)
  sun.castShadow = true
  sun.shadow.autoUpdate = false
  sun.shadow.intensity = LIGHTING.sun.shadowIntensity
  sun.shadow.radius = LIGHTING.sun.shadowRadius
  sun.shadow.bias = -0.0005
  sun.shadow.normalBias = 1 // cm
  scene.add(sun, sun.target)

  const pool = QUALITY.high.windowLights
  const windows = Array.from({ length: pool }, () => {
    const light = new THREE.SpotLight(colour(kelvinToRgb(LIGHTING.window.kelvin)), 0, LIGHTING.window.reach, (LIGHTING.window.spread * Math.PI) / 180, 1, 2)
    scene.add(light, light.target)
    return light
  })

  let current = quality
  let lastPlan: Plan = { rooms: [] }
  const redrawShadow = () => {
    sun.shadow.needsUpdate = true
  }

  const place = (plan: Plan) => {
    lastPlan = plan
    const frame = shadowFrame(plan)
    if (frame) {
      const { direction } = LIGHTING.sun
      const away = new THREE.Vector3(direction.x, direction.y, direction.z).normalize().multiplyScalar(frame.radius * 2)
      sun.target.position.set(frame.centre.x, frame.centre.y, frame.centre.z)
      sun.position.copy(sun.target.position).add(away)
      const camera = sun.shadow.camera
      camera.left = -frame.radius
      camera.right = frame.radius
      camera.top = frame.radius
      camera.bottom = -frame.radius
      camera.near = frame.radius
      camera.far = frame.radius * 3
      camera.updateProjectionMatrix()
      sun.target.updateMatrixWorld()
      sun.updateMatrixWorld()
    }
    const lit = windowLights(plan).slice(0, QUALITY[current].windowLights)
    windows.forEach((light, i) => {
      const window = lit[i]
      light.intensity = window ? candela(LIGHTING.window.lumens) : 0
      if (!window) return
      light.position.set(window.position.x, window.position.y, window.position.z)
      light.target.position.set(window.target.x, window.target.y, window.target.z)
      light.target.updateMatrixWorld()
    })
    redrawShadow()
  }

  const setQuality = (quality: Quality) => {
    current = quality
    const size = QUALITY[quality].shadowMapSize
    sun.shadow.mapSize.set(size, size)
    // A new size needs a new map.
    sun.shadow.map?.dispose()
    sun.shadow.map = null
    place(lastPlan)
  }
  setQuality(quality)

  return { sun, windows, place, redrawShadow, setQuality }
}
