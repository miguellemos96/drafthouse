// A panel that a button opens: a menu, the version list, Settings. It opens on click and closes on another click
// of the button, on Esc or on a press outside.

export type Popup = {
  isOpen: () => boolean
  open: () => void
  /** Closes the panel; with `focusButton`, the focus goes back to its button. */
  close: (focusButton?: boolean) => void
}

export type PopupOptions = {
  /** Called once the panel shows, to fill it and move the focus into it. */
  onOpen: () => void
  onClose?: () => void
  /** Esc first goes here: return true when it was for something inside the panel, which then stays open. */
  onEscape?: () => boolean
}

export function mountPopup(button: HTMLButtonElement, panel: HTMLElement, { onOpen, onClose, onEscape }: PopupOptions): Popup {
  const setOpen = (open: boolean) => {
    panel.hidden = !open
    button.setAttribute('aria-expanded', String(open))
  }
  const open = () => {
    if (!panel.hidden) return
    setOpen(true)
    onOpen()
  }
  const close = (focusButton = false) => {
    if (panel.hidden) return
    setOpen(false)
    onClose?.()
    if (focusButton) button.focus()
  }

  button.setAttribute('aria-controls', panel.id)
  button.addEventListener('click', () => (panel.hidden ? open() : close()))
  // A key pressed inside is for the panel: R there mustn't draw a room. Ctrl+Z and the like still reach the app.
  panel.addEventListener('keydown', (event) => {
    if (!event.ctrlKey && !event.metaKey && !event.altKey) event.stopPropagation()
  })
  // In the capture phase: the tools over the 3D view stop the presses they take, and Esc here does nothing else.
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || panel.hidden) return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (!onEscape?.()) close(true)
    },
    { capture: true },
  )
  document.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target as Node
      if (!panel.contains(target) && !button.contains(target)) close()
    },
    { capture: true },
  )

  setOpen(false)
  return { isOpen: () => !panel.hidden, open, close }
}
