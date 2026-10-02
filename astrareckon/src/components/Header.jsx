import { useEffect, useState } from 'react'
import Logo from './Logo'
import { Arrow, ArrowUpRight, IconClose, IconMail, IconMenu } from './Icons'

const OFFERINGS = ['Custom software', 'System integration', 'Business automation', 'AI & WhatsApp']

const NAV = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Solutions', '#work'],
  ['Services', '#services'],
  ['How We Work', '#process'],
  ['Contact', '#contact'],
]

// Sections without their own nav item light up the closest parent item.
const SECTION_TO_NAV = {
  top: '#top',
  about: '#about',
  services: '#services',
  why: '#services',
  expertise: '#process',
  process: '#process',
  industries: '#industries',
  work: '#work',
  testimonials: '#work',
  contact: '#contact',
}

const EMAIL = 'astrareckon@gmail.com'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track the section crossing the middle of the viewport.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(SECTION_TO_NAV[e.target.id] ?? '')
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled || open ? 'header--scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <ul className="topbar__offer" aria-label="What we do">
            {OFFERINGS.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <ul className="topbar__links">
            <li>
              <a href={`mailto:${EMAIL}`}>
                <IconMail className="icon topbar__ext" /> {EMAIL}
              </a>
            </li>
            <li>
              <a href="#services">
                Build · Integrate · Automate <ArrowUpRight className="icon topbar__ext" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="header__bar">
        <div className="container header__inner">
          <a href="#top" className="header__logo" onClick={close} aria-label="AstraReckon — home">
            <Logo />
          </a>

          <nav className="header__nav" aria-label="Primary">
            <ul>
              {NAV.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`header__link ${active === href ? 'is-active' : ''}`}
                    aria-current={active === href ? 'location' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <a href="#contact" className="btn btn--primary btn--sm header__cta">
              Talk to Our Experts <Arrow />
            </a>
            <button
              type="button"
              className="header__burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container mobile-menu__inner" aria-label="Mobile">
          <ul className="mobile-menu__list">
            {NAV.map(([label, href], i) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={close}
                  className={active === href ? 'is-active' : undefined}
                  aria-current={active === href ? 'location' : undefined}
                >
                  <span className="num">0{i + 1}</span>
                  <span className="mobile-menu__label">{label}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__foot">
            <a href="#contact" className="btn btn--primary" onClick={close}>
              Talk to Our Experts <Arrow />
            </a>
            <div className="mobile-menu__contact">
              <span className="label">Contact</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
