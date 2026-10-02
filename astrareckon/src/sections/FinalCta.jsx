import { useState } from 'react'
import { Arrow, IconMail } from '../components/Icons'

const EMAIL = 'astrareckon@gmail.com'

export default function FinalCta() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  async function submitEnquiry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = Object.fromEntries(new FormData(form).entries())
    setStatus({ type: 'sending', message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        setStatus({ type: 'error', message: result.error || 'Your enquiry could not be sent. Please try again.' })
        return
      }

      form.reset()
      setStatus({ type: 'success', message: 'Thanks, your enquiry has been sent to our team.' })
    } catch {
      setStatus({
        type: 'error',
        message: 'We could not send your enquiry. Please try again or email us directly.',
      })
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow" data-reveal>Start a conversation</p>
          <h2 className="contact-copy__title" data-reveal style={{ '--d': '.05s' }}>
            Have a business challenge in mind?
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            Tell us what you need to solve. We’ll help you explore a practical technology approach.
          </p>
          <a className="contact-copy__email" href={`mailto:${EMAIL}`} data-reveal style={{ '--d': '.15s' }}>
            <IconMail /> {EMAIL}
          </a>
        </div>

        <form className="contact-form" onSubmit={submitEnquiry} data-reveal style={{ '--d': '.1s' }}>
          <div className="contact-form__trap" aria-hidden="true">
            <label>
              Leave this field empty
              <input name="website" tabIndex="-1" autoComplete="off" />
            </label>
          </div>
          <div className="contact-form__grid">
            <label className="contact-field">
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>

            <label className="contact-field">
              <span>Company <small>(optional)</small></span>
              <input name="company" type="text" autoComplete="organization" />
            </label>

            <label className="contact-field">
              <span>Business email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>

            <label className="contact-field">
              <span>Phone / WhatsApp</span>
              <input name="phone" type="tel" autoComplete="tel" required />
            </label>

            <label className="contact-field contact-field--full">
              <span>What do you need help with?</span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                <option>Custom Software</option>
                <option>ERP / CRM</option>
                <option>System Integration</option>
                <option>Business Automation</option>
                <option>Website</option>
                <option>Mobile Application</option>
                <option>AI Chatbot</option>
                <option>WhatsApp Automation</option>
                <option>Other</option>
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
          {status.message && (
            <p
              className="contact-form__status"
              data-state={status.type}
              role="status"
              aria-live={status.type === 'error' ? 'assertive' : 'polite'}
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
