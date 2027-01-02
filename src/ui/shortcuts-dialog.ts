// Help > Shortcuts: a window that lists every keyboard shortcut.
import { t } from '../i18n/index.ts'
import { commandKey } from './shortcuts.ts'

export type ShortcutsDialog = { open: () => void; render: () => void }

const rows = (mac: boolean): [label: string, keys: string][] => [
  [t('file.export'), commandKey('S', mac)],
  [t('file.import'), commandKey('O', mac)],
  [t('history.undo'), commandKey('Z', mac)],
  [t('history.redo'), mac ? '⌘⇧Z' : 'Ctrl+Y'],
  [t('item.panel.duplicate'), commandKey('D', mac)],
  [t('item.panel.delete'), t('key.delete')],
  [t('shortcuts.rotate'), 'R · Q · E'],
  [t('shortcuts.nudge'), t('key.arrows')],
  [t('shortcuts.nudgeFine'), `${t('key.shift')}+${t('key.arrows')}`],
  [t('shortcuts.next'), 'Tab'],
  [t('shortcuts.deselect'), 'Esc'],
  [t('grid.label'), 'G'],
  [t('walls.label'), 'W'],
  [t('snap.label'), 'S'],
  [t('room.draw.tool'), 'R'],
  [t('measure.tool'), 'M'],
  [t('shortcuts.title'), '?'],
]

export function mountShortcutsDialog(parent: HTMLElement, mac: boolean): ShortcutsDialog {
  const dialog = document.createElement('dialog')
  dialog.id = 'shortcuts'
  const title = document.createElement('h2')
  title.id = 'shortcuts-title'
  dialog.setAttribute('aria-labelledby', title.id)
  const list = document.createElement('dl')
  const close = document.createElement('button')
  close.type = 'button'
  close.addEventListener('click', () => dialog.close())
  dialog.append(title, list, close)
  // No shortcut acts on the home behind the window.
  dialog.addEventListener('keydown', (event) => event.stopPropagation())
  // A click on the backdrop lands on the dialog itself, outside its box.
  dialog.addEventListener('click', (event) => {
    const box = dialog.getBoundingClientRect()
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom
    if (event.target === dialog && !inside) dialog.close()
  })
  parent.append(dialog)

  const render = () => {
    title.textContent = t('shortcuts.title')
    close.textContent = t('shortcuts.close')
    list.replaceChildren(
      ...rows(mac).map(([label, keys]) => {
        const row = document.createElement('div')
        const term = document.createElement('dt')
        term.textContent = label
        const value = document.createElement('dd')
        const key = document.createElement('kbd')
        key.textContent = keys
        value.append(key)
        row.append(term, value)
        return row
      }),
    )
  }
  render()
  return { open: () => dialog.showModal(), render }
}
