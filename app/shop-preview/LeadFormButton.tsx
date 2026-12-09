'use client'

import { useState } from 'react'
import { CHAT_WIDGET_ID } from '@/lib/analytics'

/**
 * Opens the LeadConnector chat widget already embedded in the root layout
 * (widgets.leadconnectorhq.com, data-widget-id CHAT_WIDGET_ID). That widget
 * is the site's GoHighLevel form: name, phone, and message. It has no URL
 * prefill parameter for a home name, so this only opens it.
 */
export default function LeadFormButton({
  label,
  homeTitle,
  intent,
  variant,
}: {
  label: string
  homeTitle: string
  intent: 'request-info' | 'schedule-tour'
  variant: 'primary' | 'secondary'
}) {
  const [note, setNote] = useState<string | null>(null)

  async function openForm() {
    setNote(null)
    const deadline = Date.now() + 8000
    while (Date.now() < deadline) {
      if (clickWidgetLauncher()) return
      await new Promise((resolve) => window.setTimeout(resolve, 200))
    }
    setNote('The contact form is still loading. Try again in a moment.')
  }

  return (
    <>
      <button
        type="button"
        className={variant === 'primary' ? 'sp-btn sp-btn-primary' : 'sp-btn sp-btn-secondary'}
        aria-label={`${label}: ${homeTitle}`}
        data-cta={intent}
        data-home={homeTitle}
        onClick={openForm}
      >
        {label}
      </button>
      {note && <p className="sp-form-note">{note}</p>}
    </>
  )
}

function clickWidgetLauncher(): boolean {
  // The loader <script> also carries data-widget-id, so match the widget element only.
  const widget = document.querySelector('chat-widget')
  if (!(widget instanceof HTMLElement)) return false
  if (widget.getAttribute('data-widget-id') && widget.getAttribute('data-widget-id') !== CHAT_WIDGET_ID) {
    return false
  }

  const root = widget.shadowRoot
  const scope: ParentNode = root ?? widget
  // The prompt's close control is also a button. Open the panel itself.
  const button = scope.querySelector(
    '#lc_text-widget--btn, button[aria-label="Select to open the chat widget"]',
  )
  if (!(button instanceof HTMLElement)) return false
  // A plain click() does not open this widget. It listens for the pointer sequence.
  const init = { bubbles: true, cancelable: true, composed: true }
  button.dispatchEvent(new PointerEvent('pointerdown', { ...init, pointerId: 1, pointerType: 'mouse', isPrimary: true }))
  button.dispatchEvent(new MouseEvent('mousedown', init))
  button.dispatchEvent(new PointerEvent('pointerup', { ...init, pointerId: 1, pointerType: 'mouse', isPrimary: true }))
  button.dispatchEvent(new MouseEvent('mouseup', init))
  button.dispatchEvent(new MouseEvent('click', init))
  return true
}
