// A phone's version bar: a selector of the home's versions, with the current one's price total, its difference from
// the first version, and how many items have no price. Elsewhere the top bar has the version switcher instead.
// See "Versions and prices" in docs/spec.md.
import { t } from '../i18n/index.ts'
import { currentVersion, switchVersion } from '../model/home.ts'
import type { Store } from '../model/store.ts'
import { differenceText, totalText, unpricedText } from './price-text.ts'

export type VersionBar = { render: () => void }

export function mountVersionBar(parent: HTMLElement, store: Store): VersionBar {
  const bar = document.createElement('div')
  bar.id = 'version-bar'

  // A label beside the selector, not around it, so its name is only "Version".
  const selectRow = document.createElement('div')
  selectRow.className = 'row'
  const selectText = document.createElement('label')
  const select = document.createElement('select')
  select.id = 'version-select'
  selectText.htmlFor = select.id
  selectRow.append(selectText, select)
  select.addEventListener('change', () => {
    if (select.value !== store.get().currentVersionId) store.set(switchVersion(store.get(), select.value))
  })

  const prices = document.createElement('div')
  prices.className = 'prices'
  prices.setAttribute('aria-live', 'polite')
  const lines = [0, 1, 2].map(() => document.createElement('p'))
  prices.append(...lines)

  const render = () => {
    const home = store.get()
    const current = currentVersion(home)
    selectText.textContent = t('version.label')
    select.replaceChildren(
      ...home.versions.map((v) => {
        const option = document.createElement('option')
        option.value = v.id
        option.textContent = v.name
        return option
      }),
    )
    select.value = home.currentVersionId
    const texts = [totalText(current), differenceText(home, current), unpricedText(current)]
    lines.forEach((line, i) => {
      line.textContent = texts[i]
      line.hidden = texts[i] === ''
    })
    prices.hidden = texts.every((text) => text === '')
  }

  store.subscribe(render)
  render()
  bar.append(selectRow, prices)
  parent.appendChild(bar)
  return { render }
}
