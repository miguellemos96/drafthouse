// The version switcher in the top bar: a quiet button with the current version's name, which opens the list of
// the home's versions. Each row shows the version's total and how many items have no price; Compare adds the
// difference from the first version. Duplicate, Rename and Delete act on the current version. Each action is one
// store change, so it is autosaved and undone in one step. Delete asks for confirmation in the list first.
// See "Layout" and "Versions and prices" in docs/spec.md; the rules are in src/model/home.ts.
import { t } from '../i18n/index.ts'
import { canDeleteVersion, currentVersion, deleteVersion, duplicateVersion, renameVersion, switchVersion, type Version } from '../model/home.ts'
import type { Store } from '../model/store.ts'
import { icon } from './icons.ts'
import { mountPopup } from './popup.ts'
import { differenceText, totalAmounts, unpricedText } from './price-text.ts'

export type VersionSwitcher = { render: () => void }

type Mode = 'idle' | 'renaming' | 'confirming'

export function mountVersionSwitcher(parent: HTMLElement, store: Store): VersionSwitcher {
  const root = document.createElement('div')
  root.className = 'menu'
  const opener = document.createElement('button')
  opener.type = 'button'
  opener.id = 'version-switcher'
  opener.setAttribute('aria-haspopup', 'dialog')
  const openerName = document.createElement('span')
  openerName.className = 'name'
  opener.append(openerName, icon('chevron'))

  const panel = document.createElement('section')
  panel.id = 'versions'
  panel.className = 'popup'
  panel.setAttribute('role', 'dialog')
  const title = document.createElement('h2')
  title.id = 'versions-title'
  panel.setAttribute('aria-labelledby', title.id)
  const list = document.createElement('ul')

  const button = (id: string, onClick: () => void) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.id = id
    b.addEventListener('click', onClick)
    return b
  }

  let mode: Mode = 'idle'
  let comparing = false

  const duplicate = button('version-duplicate', () => store.set(duplicateVersion(store.get(), crypto.randomUUID())))
  const rename = button('version-rename', () => {
    mode = 'renaming'
    nameInput.value = currentVersion(store.get()).name
    nameInput.removeAttribute('aria-invalid')
    render()
    nameInput.focus()
    nameInput.select()
  })
  const compare = button('version-compare', () => {
    comparing = !comparing
    render()
  })
  const remove = button('version-delete', () => {
    mode = 'confirming'
    render()
    confirmYes.focus()
  })
  const actions = document.createElement('div')
  actions.className = 'buttons'
  actions.append(duplicate, rename, compare, remove)

  // Rename: a name field with Save and Cancel. Enter saves, Escape cancels.
  const renameForm = document.createElement('form')
  renameForm.id = 'version-rename-form'
  const nameLabel = document.createElement('label')
  const nameText = document.createElement('span')
  const nameInput = document.createElement('input')
  nameInput.id = 'version-name'
  nameInput.type = 'text'
  nameInput.maxLength = 80
  nameLabel.append(nameText, nameInput)
  const save = document.createElement('button')
  save.type = 'submit'
  const cancelRename = button('version-rename-cancel', () => cancel())
  const renameButtons = document.createElement('div')
  renameButtons.className = 'buttons'
  renameButtons.append(save, cancelRename)
  renameForm.append(nameLabel, renameButtons)
  renameForm.addEventListener('submit', (event) => {
    event.preventDefault()
    if (nameInput.value.trim() === '') {
      nameInput.setAttribute('aria-invalid', 'true')
      return
    }
    const home = store.get()
    const renamed = renameVersion(home, home.currentVersionId, nameInput.value)
    cancel()
    if (currentVersion(renamed).name !== currentVersion(home).name) store.set(renamed)
  })

  // Delete: asks first, in the list.
  const confirm = document.createElement('div')
  confirm.id = 'version-confirm'
  confirm.setAttribute('role', 'alertdialog')
  const question = document.createElement('p')
  question.id = 'version-confirm-text'
  confirm.setAttribute('aria-describedby', question.id)
  const confirmYes = button('version-delete-yes', () => {
    cancel()
    const home = store.get()
    const next = deleteVersion(home, home.currentVersionId)
    if (next !== home) store.set(next)
  })
  const confirmNo = button('version-delete-cancel', () => cancel())
  const confirmButtons = document.createElement('div')
  confirmButtons.className = 'buttons'
  confirmButtons.append(confirmYes, confirmNo)
  confirm.append(question, confirmButtons)

  /** Ends renaming or the delete question, and puts the focus back on the action that started it. */
  const cancel = () => {
    const from = mode === 'renaming' ? rename : remove
    mode = 'idle'
    render()
    from.focus()
  }

  const row = (version: Version) => {
    const home = store.get()
    const item = document.createElement('li')
    const pick = document.createElement('button')
    pick.type = 'button'
    pick.dataset.version = version.id
    if (version.id === home.currentVersionId) pick.setAttribute('aria-current', 'true')
    const text = (className: string, value: string) => {
      const span = document.createElement('span')
      span.className = className
      span.textContent = value
      return span
    }
    const details = [
      ['difference', comparing ? differenceText(home, version) : ''],
      ['unpriced', unpricedText(version)],
    ].filter(([, value]) => value !== '')
    pick.append(text('name', version.name), text('total', totalAmounts(version) || t('version.noTotal')), ...details.map(([className, value]) => text(className, value)))
    pick.addEventListener('click', () => {
      popup.close(true)
      if (version.id !== store.get().currentVersionId) store.set(switchVersion(store.get(), version.id))
    })
    item.append(pick)
    return item
  }

  const render = () => {
    const home = store.get()
    const current = currentVersion(home)
    openerName.textContent = current.name
    opener.title = t('version.current', { name: current.name })
    opener.setAttribute('aria-label', opener.title)
    title.textContent = t('version.list', { name: home.name?.trim() || t('home.unnamed') })
    // The rows are drawn again, so a focused one hands the focus to its new self.
    const focused = list.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.version : undefined
    list.replaceChildren(...home.versions.map(row))
    if (focused !== undefined) list.querySelector<HTMLElement>(`[data-version="${CSS.escape(focused)}"]`)?.focus()
    duplicate.textContent = t('version.duplicate')
    duplicate.title = t('version.duplicate.title')
    rename.textContent = t('version.rename')
    compare.textContent = t('version.compare')
    compare.setAttribute('aria-pressed', String(comparing))
    remove.textContent = t('version.delete')
    const deletable = canDeleteVersion(home)
    remove.disabled = !deletable
    remove.title = deletable ? '' : t('version.delete.last')
    nameText.textContent = t('version.rename.name')
    save.textContent = t('version.rename.save')
    cancelRename.textContent = t('version.cancel')
    question.textContent = t('version.delete.confirm', { name: current.name })
    confirmYes.textContent = t('version.delete.yes')
    confirmNo.textContent = t('version.cancel')
    renameForm.hidden = mode !== 'renaming'
    confirm.hidden = mode !== 'confirming'
    actions.hidden = mode !== 'idle'
  }

  panel.append(title, list, actions, renameForm, confirm)
  root.append(opener, panel)
  parent.append(root)
  const popup = mountPopup(opener, panel, {
    onOpen: () => {
      render()
      list.querySelector<HTMLElement>('[aria-current]')?.focus()
    },
    onClose: () => {
      mode = 'idle'
      render()
    },
    onEscape: () => {
      if (mode === 'idle') return false
      cancel()
      return true
    },
  })
  // Any change to the home (an undo, say) closes an open rename or confirmation, so it never acts on a stale version.
  store.subscribe(() => {
    mode = 'idle'
    render()
  })
  render()
  return { render }
}
