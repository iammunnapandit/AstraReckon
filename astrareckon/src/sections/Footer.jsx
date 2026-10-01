import BrandIcon from '../components/BrandIcons'
import Logo from '../components/Logo'
import { Arrow, IconArrowUp, IconMail } from '../components/Icons'
import { INDUSTRIES, SERVICES } from '../data/content'

const EMAIL = 'astrareckon@gmail.com'

// Links to pages that don't exist yet (Insights, Careers, legal) point to the top for now.
const COLUMNS = [
  ['Services', SERVICES.map((s) => [s.title, '#services'])],
  ['Company', [
    ['About', '#about'],
    ['Our Process', '#process'],
    ['Case Studies', '#work'],
    ['Insights', '#top'],
    ['Careers', '#top'],
    ['FAQ', '#faq'],
  ]],
  ['Industries', INDUSTRIES.map(([name]) => [name, '#industries'])],
]

const SOCIAL = [
  ['LinkedIn', 'https://www.linkedin.com/'],
  ['X', 'https://x.com/'],
  ['Instagram', 'https://www.instagram.com/'],
  ['Facebook', 'https://www.facebook.com/'],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* id="contact" lives here while FinalCta is hidden — move it back when FinalCta returns */}
        <div className="footer__cta" id="contact">
          <div>
            <p className="eyebrow footer__eyebrow">Start a project</p>
            <h2 className="footer__cta-title">
              Have a project in mind? <span>Let’s build it together.</span>
            </h2>
          </div>
          <div className="footer__cta-actions">
            <a className="btn btn--gold" href={`mailto:${EMAIL}?subject=New%20project`}>
              Start a conversation <Arrow />
            </a>
            <a className="footer__mail" href={`mailto:${EMAIL}`}>
              <IconMail className="icon" /> {EMAIL}
            </a>
          </div>
        </div>

        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p>A technology partner helping businesses build, modernize, automate and grow.</p>
            <ul className="footer__social" aria-label="Social media">
              {SOCIAL.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <BrandIcon name={label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map(([title, links]) => (
            <nav className="footer__col" key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© 2026 AstraReckon. All rights reserved.</p>
          <div className="footer__bottom-end">
            <ul className="footer__links">
              <li><a href="#top">Privacy Policy</a></li>
              <li><a href="#top">Terms of Service</a></li>
            </ul>
            <a className="footer__totop" href="#top" aria-label="Back to top">
              <IconArrowUp />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
