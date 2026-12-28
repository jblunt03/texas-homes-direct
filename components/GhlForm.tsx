const FORM_ID = 'k3g8IsqpTQ0szCN7Uvu9'
const FORM_SRC = `https://link.runmyleads.com/widget/form/${FORM_ID}`

/**
 * Inline GoHighLevel form. The embed script is loaded once from the root layout.
 * No chat widget.
 */
export default function GhlForm() {
  return (
    <div className="bmh-ghl-form w-full max-w-full overflow-hidden">
      <iframe
        src={FORM_SRC}
        id={`inline-${FORM_ID}`}
        data-form-id={FORM_ID}
        data-height="1062"
        data-layout-iframe-id={`inline-${FORM_ID}`}
        title="Contact form"
        className="block w-full max-w-full"
        style={{ width: '100%', height: '1062px', border: 'none', maxWidth: '100%' }}
      />
    </div>
  )
}
