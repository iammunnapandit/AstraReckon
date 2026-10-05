import ContactButton from '../components/ContactButton'
import { Arrow, IconMail } from '../components/Icons'
import { CONTACT_EMAIL, FINAL_CTA_TEXT } from '../data/content'

// Closing call to action on every page; both buttons open the enquiry popup.
// `tight` drops the top padding when the section above is also white.
export default function FinalCta({ tight = false }) {
  return (
    <section className={`section cta-section ${tight ? 'cta-section--tight' : ''}`} id="start">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <h2 className="cta-panel__title">
              Have a Business Challenge in Mind? <span>Let&rsquo;s Turn It Into a Digital Solution.</span>
            </h2>
            <p className="cta-panel__lead">{FINAL_CTA_TEXT}</p>
          </div>

          <div className="cta-panel__aside">
            <div className="cta-panel__actions">
              <ContactButton className="btn btn--gold">
                Start Your Project <Arrow />
              </ContactButton>
              <ContactButton className="btn btn--outline-light">Talk to Our Experts</ContactButton>
            </div>
            <a className="cta-panel__mail" href={`mailto:${CONTACT_EMAIL}`}>
              <IconMail /> {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
