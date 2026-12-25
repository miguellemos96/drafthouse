// Puts the app's tone curve (`LIGHTING.highlights` in src/model/lighting.ts) into three.js, which leaves an empty
// function for one: `CustomToneMapping`. It is Khronos Neutral's highlight roll-off without its 0.04 subtraction.
// The subtraction assumes surfaces that reflect their surroundings, which ours don't, so it turned darks nearly black.
import * as THREE from 'three'
import { LIGHTING } from '../model/lighting.ts'

const EMPTY = 'vec3 CustomToneMapping( vec3 color ) { return color; }'

const { start, desaturation } = LIGHTING.highlights
const CURVE = `vec3 CustomToneMapping( vec3 color ) {
	const float Start = ${start.toFixed(4)};
	const float Room = 1. - Start;
	color *= toneMappingExposure;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < Start ) return color;
	float newPeak = 1. - Room * Room / ( peak + Room - Start );
	color *= newPeak / peak;
	float g = 1. - 1. / ( ${desaturation.toFixed(4)} * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}`

/** The tone mapping shader with the app's curve in it. Throws when three.js no longer has the empty function. */
export const withToneCurve = (shader: string): string => {
  if (!shader.includes(EMPTY)) throw new Error('three.js changed CustomToneMapping: see src/scene/tone-mapping.ts')
  return shader.replace(EMPTY, CURVE)
}

/** Tone maps everything `renderer` draws with the app's curve. Call once, before the first render. */
export const useToneCurve = (renderer: THREE.WebGLRenderer) => {
  THREE.ShaderChunk.tonemapping_pars_fragment = withToneCurve(THREE.ShaderChunk.tonemapping_pars_fragment)
  renderer.toneMapping = THREE.CustomToneMapping
  renderer.toneMappingExposure = LIGHTING.exposure
}
