// How much of what's left of an orbit, pan or zoom the camera moves in one frame, so the glide after
// letting go lasts the same time at any frame rate (#229).

/** The share moved per frame at 60 frames a second: OrbitControls' own default. */
export const DAMPING_AT_60 = 0.05

/** A frame further apart than this counts as this long: the first frame after a pause isn't a jump. */
export const LONGEST_FRAME_MS = 100

/** The share of the remaining move to make in a frame drawn `elapsedMs` after the one before. */
export const dampingFactor = (elapsedMs: number): number => {
  const frames = Math.min(Math.max(elapsedMs, 0), LONGEST_FRAME_MS) / (1000 / 60)
  return 1 - (1 - DAMPING_AT_60) ** frames
}
