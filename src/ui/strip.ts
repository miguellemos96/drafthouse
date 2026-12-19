// One-row strips ("A strip" in docs/spec.md → Layout): a row of cards that scrolls sideways. The mouse wheel
// scrolls a strip sideways, so a mouse without a horizontal wheel can still move along it. Strips are elements
// with the `strip` class; styles.css lays them out in one row with no vertical scrollbar.

/** The class that makes an element a one-row strip. */
export const STRIP_CLASS = 'strip'

/** Pixels per line, for wheels that report lines (Firefox with some mice). */
const LINE_HEIGHT = 16

export type Wheel = Pick<WheelEvent, 'deltaX' | 'deltaY' | 'deltaMode'>

/**
 * How far a vertical wheel turn moves a strip sideways, in pixels, given the strip's visible width.
 * Zero when the turn is already mostly sideways (a trackpad or a tilt wheel), which the browser scrolls by itself.
 */
export function stripScrollDelta({ deltaX, deltaY, deltaMode }: Wheel, pageWidth: number): number {
  if (Math.abs(deltaX) >= Math.abs(deltaY)) return 0
  if (deltaMode === 1) return deltaY * LINE_HEIGHT
  if (deltaMode === 2) return deltaY * pageWidth
  return deltaY
}

/** Makes the mouse wheel scroll every strip under `root` sideways, including strips added later. */
export function enableStripWheel(root: Pick<Document, 'addEventListener'> = document): void {
  root.addEventListener(
    'wheel',
    (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const strip = target.closest<HTMLElement>(`.${STRIP_CLASS}`)
      if (!strip || strip.scrollWidth <= strip.clientWidth) return
      const delta = stripScrollDelta(event, strip.clientWidth)
      if (delta === 0) return
      event.preventDefault()
      strip.scrollLeft += delta
    },
    { passive: false },
  )
}
