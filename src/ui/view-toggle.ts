// A button that switches between the 3D orbit view and the top view: words on a phone, a 2D/3D switch in the top bar.
// Its name is the view it switches to.
import { t } from '../i18n/index.ts'

export type ViewToggle = { render: () => void }

export function mountViewToggle(parent: HTMLElement, isTopView: () => boolean, setTopView: (on: boolean) => void, { words = false }: { words?: boolean } = {}): ViewToggle {
  const button = document.createElement('button')
  button.id = 'view-toggle'
  button.type = 'button'
  const sides = (['view.switch.2d', 'view.switch.3d'] as const).map((key) => {
    const side = document.createElement('span')
    side.textContent = t(key)
    side.setAttribute('aria-hidden', 'true')
    return side
  })
  if (!words) button.append(...sides)
  const render = () => {
    const top = isTopView()
    const label = top ? t('view.orbit') : t('view.top')
    if (words) button.textContent = label
    else {
      button.title = label
      button.setAttribute('aria-label', label)
      sides[0].classList.toggle('on', top)
      sides[1].classList.toggle('on', !top)
    }
    button.setAttribute('aria-pressed', String(top))
  }
  button.addEventListener('click', () => {
    setTopView(!isTopView())
    render()
  })
  render()
  parent.appendChild(button)
  return { render }
}
