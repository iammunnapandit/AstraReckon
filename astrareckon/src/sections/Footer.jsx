import BrandIcon from '../components/BrandIcons'
import ContactButton from '../components/ContactButton'
import Logo from '../components/Logo'
import { Arrow, IconArrowUp, IconMail } from '../components/Icons'
import { CONTACT_EMAIL, FOOTER_SERVICES, FOOTER_TAGLINE, FOOTER_TEXT, NAV } from '../data/content'

// Official profiles only (doc 17): add [label, url] pairs here when they exist.
const SOCIAL = []

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="/" aria-label="AstraReckon — home">
              <Logo light />
            </a>
            <p className="footer__tagline">{FOOTER_TAGLINE}</p>
            <p>{FOOTER_TEXT}</p>
            {SOCIAL.length > 0 && (
              <ul className="footer__social" aria-label="Social media">
                {SOCIAL.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <BrandIcon name={label} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav className="footer__col" aria-label="Quick Links">
            <h2>Quick Links</h2>
            <ul>
              {NAV.map((item) => (
                <li key={item.label}>
                  {item.contact ? (
                    <ContactButton className="footer__btnlink">{item.label}</ContactButton>
                  ) : (
                    <a href={item.href}>{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Services">
            <h2>Services</h2>
            <ul>
              {FOOTER_SERVICES.map(([label, slug]) => (
                <li key={label}>
                  <a href={`/services/#${slug}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2>Contact</h2>
            <a className="footer__mail" href={`mailto:${CONTACT_EMAIL}`}>
              <IconMail /> {CONTACT_EMAIL}
            </a>
            <ContactButton className="btn btn--gold btn--sm">
              Talk to Our Experts <Arrow />
            </ContactButton>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 AstraReckon. All rights reserved.</p>
          <div className="footer__bottom-end">
            <ul className="footer__links" aria-label="Legal">
              <li><a href="#top">Privacy Policy</a></li>
              <li><a href="#top">Terms &amp; Conditions</a></li>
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
