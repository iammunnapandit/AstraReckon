import { useCallback, useEffect, useRef, useState } from 'react'
import { ContactContext } from './contactContext'
import { Arrow, IconCheck, IconClose, IconMail } from './Icons'
import { CONTACT_EMAIL, FINAL_CTA_TEXT, REQUIREMENT_CATEGORIES, SERVICES } from '../data/content'

// Web3Forms emails each enquiry to the inbox registered for this key (client-side by design).
const WEB3FORMS_ACCESS_KEY = '0b6b49b2-f70d-4e6a-b94b-b8b8e424c0bd'

const fromHash = () => (window.location.hash === '#contact' ? { service: '' } : null)

// Wraps the page: children call useContact() to open the enquiry popup.
// A #contact link or address (old bookmarks, shared URLs) opens it too.
export default function ContactProvider({ children }) {
  const [request, setRequest] = useState(fromHash) // null while closed
  const open = useCallback(({ service = '' } = {}) => setRequest({ service }), [])
  const close = useCallback(() => setRequest(null), [])

  useEffect(() => {
    const clearHash = () => {
      if (window.location.hash === '#contact') {
        history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }
    const onHash = () => {
      if (window.location.hash !== '#contact') return
      setRequest({ service: '' })
      clearHash()
    }
    clearHash()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <ContactContext.Provider value={open}>
      {children}
      <ContactDialog request={request} onClose={close} />
    </ContactContext.Provider>
  )
}

// Native <dialog>: focus stays inside while open, Esc closes it, focus returns to the button after.
function ContactDialog({ request, onClose }) {
  const dialogRef = useRef(null)
  const formRef = useRef(null)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const isOpen = request !== null
  const service = request?.service ?? ''

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) {
      dialog.showModal()
      document.documentElement.classList.add('modal-open')
      const category = SERVICES.find((s) => s.title === service)?.category
      const form = formRef.current
      if (form) {
        if (category) form.elements.requirement.value = category
        form.elements.name.focus()
      }
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen, service])

  const handleClose = () => {
    document.documentElement.classList.remove('modal-open')
    if (status.type === 'success') setStatus({ type: 'idle', message: '' })
    onClose()
  }

  async function submitEnquiry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_ACCESS_KEY)
    formData.append('subject', `New AstraReckon website enquiry: ${formData.get('requirement')}`)
    formData.append('from_name', 'AstraReckon Website')
    setStatus({ type: 'sending', message: '' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok || !result.success) {
        setStatus({
          type: 'error',
          message: result.message || result.body?.message || 'Your enquiry could not be sent. Please try again.',
        })
        return
      }

      form.reset()
      setStatus({ type: 'success', message: 'Thanks, your enquiry has been sent to our team.' })
    } catch {
      setStatus({
        type: 'error',
        message: `We could not send your enquiry. Please try again or email us at ${CONTACT_EMAIL}.`,
      })
    }
  }

  const sent = status.type === 'success'

  return (
    // Clicks on the backdrop land on the <dialog> itself; the panel fills the dialog edge to edge.
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby="contact-dialog-title"
      onClose={handleClose}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
    >
      <div className="contact-dialog__panel">
        <button type="button" className="contact-dialog__close" aria-label="Close" onClick={() => dialogRef.current.close()}>
          <IconClose />
        </button>

        <aside className="contact-dialog__aside">
          <h2 id="contact-dialog-title" className="contact-dialog__title">
            Have a Business Challenge in Mind?
          </h2>
          <p className="contact-dialog__sub">Let&rsquo;s Turn It Into a Digital Solution.</p>
          <p className="contact-dialog__text">{FINAL_CTA_TEXT}</p>
          <a className="contact-dialog__mail" href={`mailto:${CONTACT_EMAIL}`}>
            <IconMail /> {CONTACT_EMAIL}
          </a>
        </aside>

        <div className="contact-dialog__main">
          {sent ? (
            <div className="contact-dialog__done" role="status">
              <span className="contact-dialog__done-icon">
                <IconCheck />
              </span>
              <h3>{status.message}</h3>
              <button type="button" className="btn btn--primary" onClick={() => dialogRef.current.close()}>
                Close
              </button>
            </div>
          ) : (
            <form ref={formRef} className="enquiry" onSubmit={submitEnquiry}>
              <div className="contact-form__trap" aria-hidden="true">
                <input name="botcheck" type="checkbox" tabIndex="-1" style={{ display: 'none' }} />
              </div>
              {/* where the enquiry started, for the team reading it */}
              <input type="hidden" name="enquiry_from" value={service ? `${service} (${window.location.pathname})` : window.location.pathname} />

              <div className="contact-form__grid">
                <label className="contact-field">
                  <span>Name</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>

                <label className="contact-field">
                  <span>
                    Company <small>(optional)</small>
                  </span>
                  <input name="company" type="text" autoComplete="organization" />
                </label>

                <label className="contact-field">
                  <span>Business Email</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>

                <label className="contact-field">
                  <span>Phone / WhatsApp</span>
                  <input name="phone" type="tel" autoComplete="tel" required />
                </label>

                <label className="contact-field contact-field--full">
                  <span>Requirement category</span>
                  <select name="requirement" defaultValue="" required>
                    <option value="" disabled>
                      Select a category
                    </option>
                    {REQUIREMENT_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>

                <label className="contact-field contact-field--full">
                  <span>Tell us about your requirement</span>
                  <textarea name="message" rows="4" required />
                </label>
              </div>

              <div className="contact-form__actions">
                <button className="btn btn--primary" type="submit" disabled={status.type === 'sending'}>
                  {status.type === 'sending' ? 'Sending…' : 'Discuss My Project'}
                  {status.type !== 'sending' && <Arrow />}
                </button>
                <p>Your enquiry will be emailed directly to our team.</p>
              </div>
              {status.type === 'error' && (
                <p className="contact-form__status" data-state="error" role="alert">
                  {status.message}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
