import BrandIcon from '../components/BrandIcons'
import Logo from '../components/Logo'
import { IconArrowUp } from '../components/Icons'
import { INDUSTRIES, SERVICES } from '../data/content'

const COLUMNS = [
  ['Services', SERVICES.map((s) => [s.title, '#services'])],
  ['Company', [
    ['Home', '#top'],
    ['About', '#about'],
    ['Solutions', '#work'],
    ['Services', '#services'],
    ['How We Work', '#process'],
    ['Contact', '#contact'],
  ]],
  ['Industries', INDUSTRIES.map(([name]) => [name, '#industries'])],
]

const SOCIAL = []

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>AstraReckon simplifies complex business processes with custom software, ERP, system integration, automation and practical AI solutions.</p>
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
