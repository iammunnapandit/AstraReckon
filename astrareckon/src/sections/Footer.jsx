import Logo from '../components/Logo'
import { INDUSTRIES, SERVICES } from '../data/content'

// Links to pages that don't exist yet (Insights, Careers, legal) point to the top for now.
const COLUMNS = [
  ['Services', SERVICES.map((s) => [s.title, '#services'])],
  ['Company', [
    ['About', '#about'],
    ['Our Process', '#process'],
    ['Case Studies', '#work'],
    ['Careers', '#top'],
  ]],
  ['Industries', INDUSTRIES.map(([name]) => [name, '#industries'])],
  ['Resources', [
    ['Insights', '#top'],
    ['Technology', '#expertise'],
    ['FAQ', '#faq'],
  ]],
  ['Contact', [
    ['hello@astrareckon.com', 'mailto:hello@astrareckon.com'],
    ['Start a project', '#contact'],
  ]],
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
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>A technology partner helping businesses build, modernize, automate and grow.</p>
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
          <ul className="footer__links">
            {SOCIAL.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
            <li className="footer__legal"><a href="#top">Privacy Policy</a></li>
            <li><a href="#top">Terms</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
