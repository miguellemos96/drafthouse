// Export and Import: download the home as a .drafthouse.json file, or open one.
// A file that can't be opened shows a message and leaves the current home as it was.
// On a computer or tablet both are commands of the top bar; a phone has an Export button only.
import { t, type StringKey } from '../i18n/index.ts'
import { fileName, importFile, toFile, type FileError, type ReadResult } from '../model/saveFile.ts'
import type { Store } from '../model/store.ts'

/** Downloads the home as a file. */
export function exportHome(store: Store): void {
  const home = store.get()
  const url = URL.createObjectURL(new Blob([toFile(home)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName(home)
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

export type Importer = {
  /** Asks for a file and opens it. */
  choose: () => void
  render: () => void
}

/** `onImport` runs just before an imported home replaces the current one. */
export function mountImporter(parent: HTMLElement, store: Store, onImport: () => void): Importer {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json,application/json'
  input.hidden = true

  const message = document.createElement('p')
  message.id = 'file-message'
  message.setAttribute('role', 'alert')
  let error: FileError | 'unreadable' | null = null

  const render = () => {
    message.textContent = error ? t(`file.error.${error}` satisfies StringKey) : ''
    message.hidden = error === null
  }

  input.addEventListener('change', async () => {
    const file = input.files?.[0]
    input.value = '' // so choosing the same file again fires another change
    if (!file) return
    let result: ReadResult
    try {
      result = await importFile(file)
    } catch {
      error = 'unreadable'
      render()
      return
    }
    error = result.ok ? null : result.error
    if (result.ok) {
      onImport()
      store.set(result.home)
    }
    render()
  })

  render()
  parent.append(input, message)
  return { choose: () => input.click(), render }
}

/** The phone's Export button. */
export function mountExportButton(parent: HTMLElement, store: Store): { render: () => void } {
  const bar = document.createElement('div')
  bar.id = 'file-buttons'
  const button = document.createElement('button')
  button.type = 'button'
  button.id = 'export'
  button.addEventListener('click', () => exportHome(store))
  const render = () => (button.textContent = t('file.export'))
  render()
  bar.append(button)
  parent.appendChild(bar)
  return { render }
}
