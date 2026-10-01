import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { SERVICES } from '../data/content'

const EMAIL = 'astrareckon@gmail.com'
const pad = (n) => String(n).padStart(2, '0')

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
              From business challenges to <span className="accent">technology solutions.</span>
            </h2>
          </div>
          <p className="lead services__aside" data-reveal style={{ '--d': '.1s' }}>
            Six practices, one team — from the first strategy conversation to long-term support.
          </p>
        </div>

        <ol className="svc-stack" ref={listRef}>
          {SERVICES.map(({ title, summary, tags, photo, alt }, i) => (
            <li key={title} className="svc-stack__item" style={{ '--i': i }}>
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
                      {tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="svc-panel__link" href="#contact">
                    Discuss this service <Arrow />
                  </a>
                </div>
                <Photo
                  name={photo}
                  alt={alt}
                  reveal={false}
                  className="svc-panel__photo"
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
              </article>
            </li>
          ))}
        </ol>

        <div className="services__cta" data-reveal>
          <p>
            <strong>Not sure which service fits?</strong> Tell us about your goals and we’ll recommend the right
            approach.
          </p>
          <a className="btn btn--primary" href={`mailto:${EMAIL}?subject=Consultation%20request`}>
            Book a consultation <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
