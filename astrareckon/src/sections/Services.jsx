import { Fragment, useState } from 'react'
import { Arrow, IconCheck } from '../components/Icons'
import Photo from '../components/Photo'
import ServiceIcon from '../components/ServiceIcon'
import { SERVICES, SERVICES_INTRO } from '../data/content'

export default function Services() {
  const [active, setActive] = useState(SERVICES[0].slug)

  function selectService(slug) {
    setActive(slug)
    // On small screens the previous panel may have closed above the selected service.
    if (window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => {
        document.getElementById(`preview-${slug}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      })
    }
  }

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="grid sec-head">
          <div className="sec-head__main">
            <p className="eyebrow" data-reveal>Our Services</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Software, Automation &amp; <span className="accent">Digital Marketing.</span>
            </h2>
          </div>
          <p className="lead sec-head__aside" data-reveal style={{ '--d': '.1s' }}>
            {SERVICES_INTRO}
          </p>
        </div>

        <div className="services__catalog" style={{ '--count': SERVICES.length }}>
          {SERVICES.map(({ slug, title, summary, capabilities, photo, alt }) => {
            const open = active === slug
            return (
              <Fragment key={slug}>
                <h3 className="services__option">
                  <button
                    type="button"
                    id={`option-${slug}`}
                    aria-expanded={open}
                    aria-disabled={open}
                    aria-controls={`preview-${slug}`}
                    onClick={() => !open && selectService(slug)}
                  >
                    <ServiceIcon slug={slug} />
                    {title}
                    <Arrow className="icon services__arrow" />
                  </button>
                </h3>
                <div
                  className="svc-panel"
                  id={`preview-${slug}`}
                  role="region"
                  aria-labelledby={`option-${slug}`}
                  hidden={!open}
                >
                  <Photo
                    name={photo}
                    alt={alt}
                    reveal={false}
                    className={`svc-panel__photo${slug === 'dynamics-365fo' ? ' svc-panel__photo--contain' : ''}`}
                    sizes="(max-width: 760px) 100vw, 55vw"
                  />
                  <div className="svc-panel__content">
                    <p className="svc-panel__summary">{summary}</p>
                    <ul className="svc-panel__caps" aria-label={`${title} capabilities`}>
                      {capabilities.slice(0, 6).map((capability) => (
                        <li key={capability}><IconCheck /> {capability}</li>
                      ))}
                    </ul>
                    <a className="link" href={`/services/#${slug}`}>
                      Explore this service <Arrow />
                    </a>
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>

        <div className="services__cta">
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
