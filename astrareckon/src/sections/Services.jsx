import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { SERVICES, SERVICES_INTRO } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')
const PANEL_CAPS = 6 // capabilities shown per panel; the Services page lists them all

// Stacked service panels: each one sticks below the header and the next slides up over it.
// As a panel is covered it eases back (slight scale + shade) so the stack reads in depth.
export default function Services() {
  const listRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...listRef.current.children]
    let raf = 0

    const update = () => {
      raf = 0
      for (let i = 0; i < items.length - 1; i++) {
        const cur = items[i].getBoundingClientRect()
        const next = items[i + 1].getBoundingClientRect()
        // 0 while the next panel is below this one, 1 once it fully covers it
        const cover = Math.min(1, Math.max(0, (cur.bottom - next.top) / cur.height))
        items[i].style.setProperty('--cover', cover.toFixed(3))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="grid services__head">
          <div className="services__intro">
            <p className="eyebrow" data-reveal>Our Services</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology Solutions for <span className="accent">Modern Businesses.</span>
            </h2>
          </div>
          <p className="lead services__aside" data-reveal style={{ '--d': '.1s' }}>
            {SERVICES_INTRO}
          </p>
        </div>

        <ol className="svc-stack" ref={listRef}>
          {SERVICES.map(({ slug, title, summary, capabilities, photo, alt }, i) => (
            <li key={slug} className="svc-stack__item" style={{ '--i': i }}>
              <article className="svc-panel">
                <div className="svc-panel__content">
                  <p className="svc-panel__index">
                    <span>{pad(i + 1)}</span> / {pad(SERVICES.length)}
                  </p>
                  <h3 className="svc-panel__title">{title}</h3>
                  <p className="svc-panel__summary">{summary}</p>
                  <div className="svc-panel__caps">
                    <p className="svc-panel__label">Capabilities</p>
                    <ul>
                      {capabilities.slice(0, PANEL_CAPS).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="svc-panel__link" href={`/services/#${slug}`}>
                    Explore this service <Arrow />
                  </a>
                </div>
                <Photo
                  name={photo}
                  alt={alt}
                  reveal={false}
                  className={`svc-panel__photo${slug === 'dynamics-365fo' ? ' svc-panel__photo--contain' : ''}`}
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
              </article>
            </li>
          ))}
        </ol>

        <div className="services__cta" data-reveal>
          <a className="btn btn--primary" href="/solutions/">
            Explore Our Solutions <Arrow />
          </a>
          <a className="btn btn--secondary" href="/services/">
            View All Services
          </a>
        </div>
      </div>
    </section>
  )
}
