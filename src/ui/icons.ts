// The app's line icons, drawn on a 16 × 16 square in the text colour. An icon is never the only name of a control.

const PATHS = {
  house: 'M2.5 7.5 8 3l5.5 4.5M4 6.5V13h8V6.5M6.8 13V9.5h2.4V13',
  chevron: 'm4.5 6.5 3.5 3.5 3.5-3.5',
  undo: 'M6 3 3 6l3 3M3 6h6.5a3.5 3.5 0 0 1 0 7H6',
  redo: 'm10 3 3 3-3 3M13 6H6.5a3.5 3.5 0 0 0 0 7H10',
  grid: 'M2.5 2.5h11v11h-11zM2.5 6.2h11M2.5 9.8h11M6.2 2.5v11M9.8 2.5v11',
  walls: 'M2.5 4.5 8 2.5v9l-5.5 2zM8 2.5l5.5 2M8 11.5l5.5 2M13.5 4.5v1.8M13.5 8.1v1.8M13.5 11.7v1.8',
  drawerHidden: 'M2.5 3h11v10h-11zM2.5 11h11',
  drawerStrip: 'M2.5 3h11v10h-11zM2.5 8.5h11',
  drawerOpen: 'M2.5 3h11v10h-11zM2.5 5.5h11',
  settings: 'M2.5 4.5h6M11.5 4.5h2M2.5 11.5h2M7.5 11.5h6M10 3v3M6 10v3',
} as const

export type IconName = keyof typeof PATHS

const SVG = 'http://www.w3.org/2000/svg'

export function icon(name: IconName): SVGSVGElement {
  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', '0 0 16 16')
  svg.setAttribute('class', 'icon')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS(SVG, 'path')
  path.setAttribute('d', PATHS[name])
  svg.append(path)
  return svg
}
