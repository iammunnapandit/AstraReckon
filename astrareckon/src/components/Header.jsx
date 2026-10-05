import { useEffect, useState } from 'react'
import Logo from './Logo'
import ContactButton from './ContactButton'
import ServiceIcon from './ServiceIcon'
import { Arrow, IconChevronDown, IconClose, IconMail, IconMenu } from './Icons'
import { CONTACT_EMAIL, FRAMEWORK, NAV, SERVICES } from '../data/content'

const OFFERINGS = ['Custom software', 'System integration', 'Business automation', 'AI & WhatsApp']

const serviceHref = (slug) => `/services/#${slug}`

// `page` is the current page (data-page on #root); its nav item is marked active.
export default function Header({ page }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false) // the Services list inside the mobile menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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

  // The submenu opens on hover or keyboard focus (CSS); Esc inside it closes it by moving focus back
  // to the Services link, which keeps it open only while hovered.
  const onSubKey = (e) => {
    if (e.key !== 'Escape') return
    const link = e.currentTarget.querySelector('.header__link')
    link?.focus({ preventScroll: true })
    link?.blur()
  }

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
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <IconMail className="icon topbar__ext" /> {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href="/services/">
                {FRAMEWORK} <Arrow className="icon topbar__ext" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="header__bar">
        <div className="container header__inner">
          <a href="/" className="header__logo" aria-label="AstraReckon — home">
            <Logo />
          </a>

          <nav className="header__nav" aria-label="Primary">
            <ul>
              {NAV.map((item) => {
                const active = item.page === page
                if (item.contact) {
                  return (
                    <li key={item.label} className="header__item">
                      <ContactButton className="header__link">{item.label}</ContactButton>
                    </li>
                  )
                }
                return (
                  <li
                    key={item.label}
                    className={item.sub ? 'header__item has-sub' : 'header__item'}
                    onKeyDown={item.sub ? onSubKey : undefined}
                  >
                    <a
                      href={item.href}
                      className={`header__link ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                      {item.sub && <IconChevronDown className="icon header__chev" />}
                    </a>
                    {item.sub && (
                      <div className="subnav">
                        <ul className="subnav__grid">
                          {SERVICES.map((s) => (
                            <li key={s.slug}>
                              <a className="subnav__link" href={serviceHref(s.slug)}>
                                <span className="subnav__icon">
                                  <ServiceIcon slug={s.slug} />
                                </span>
                                <span className="subnav__text">
                                  <b>{s.title}</b>
                                  <small>{s.summary}</small>
                                </span>
                              </a>
                            </li>
                          ))}
                          <li>
                            <a className="subnav__all" href="/services/">
                              <span className="subnav__all-label">Our Services</span>
                              <b>Technology Solutions for Modern Businesses</b>
                              <span className="subnav__all-cta">
                                View all services <Arrow />
                              </span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header__actions">
            <ContactButton className="btn btn--primary btn--sm header__cta">
              Talk to Our Experts <Arrow />
            </ContactButton>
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
            {NAV.map((item, i) => {
              const active = item.page === page
              const num = <span className="num">0{i + 1}</span>
              if (item.contact) {
                return (
                  <li key={item.label}>
                    <ContactButton className="mobile-menu__row" onClick={close}>
                      {num}
                      <span className="mobile-menu__label">{item.label}</span>
                      <Arrow />
                    </ContactButton>
                  </li>
                )
              }
              return (
                <li key={item.label}>
                  <div className="mobile-menu__line">
                    <a
                      href={item.href}
                      onClick={close}
                      className={`mobile-menu__row ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {num}
                      <span className="mobile-menu__label">{item.label}</span>
                      {!item.sub && <Arrow />}
                    </a>
                    {item.sub && (
                      <button
                        type="button"
                        className={`mobile-menu__toggle ${servicesOpen ? 'is-open' : ''}`}
                        aria-label={servicesOpen ? 'Hide services' : 'Show services'}
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services"
                        onClick={() => setServicesOpen((v) => !v)}
                      >
                        <IconChevronDown />
                      </button>
                    )}
                  </div>
                  {item.sub && (
                    <ul id="mobile-services" className="mobile-menu__sub" hidden={!servicesOpen}>
                      {SERVICES.map((s) => (
                        <li key={s.slug}>
                          <a href={serviceHref(s.slug)} onClick={close}>
                            <ServiceIcon slug={s.slug} />
                            {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mobile-menu__foot">
            <ContactButton className="btn btn--primary" onClick={close}>
              Talk to Our Experts <Arrow />
            </ContactButton>
            <div className="mobile-menu__contact">
              <span className="label">Contact</span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
