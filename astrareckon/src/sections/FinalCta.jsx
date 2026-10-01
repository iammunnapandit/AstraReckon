import { Arrow, IconMail } from '../components/Icons'
import Photo from '../components/Photo'

const EMAIL = 'astrareckon@gmail.com'
const pad = (n) => String(n).padStart(2, '0')

// What happens after someone gets in touch
const NEXT = [
  ['Share your goals', 'Tell us what you are working on and where you want to get to.'],
  ['We scope the approach', 'A clear plan and estimate — fixed-scope or phased.'],
  ['Start building', 'Short iterations, with working software early.'],
]

// Closing call to action: a navy panel with the fibre-optic photo fading in from the right.
export default function FinalCta() {
  return (
    <section className="section cta-section" id="contact">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <Photo name="stats" alt="" reveal={false} className="cta-panel__photo" sizes="(max-width: 900px) 100vw, 60vw" />

          <div className="cta-panel__content">
            <p className="eyebrow cta-panel__eyebrow">Start a project</p>
            <h2 className="cta-panel__title">
              Ready to build <span>what’s next?</span>
            </h2>
            <p className="cta-panel__lead">
              Let’s turn your business challenge into a technology solution. Tell us what you are working on and we
              will suggest a sensible next step.
            </p>
            <div className="cta-panel__actions">
              <a className="btn btn--gold" href={`mailto:${EMAIL}?subject=New%20project`}>
                Start a conversation <Arrow />
              </a>
              <a className="btn btn--outline-light" href={`mailto:${EMAIL}`}>
                <IconMail /> {EMAIL}
              </a>
            </div>
          </div>

          <ol className="cta-panel__next" aria-label="What happens next">
            {NEXT.map(([title, text], i) => (
              <li key={title}>
                <span className="cta-panel__step">{pad(i + 1)}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
