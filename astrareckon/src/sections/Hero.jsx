import { useRef } from 'react'
import { CheckCircleIcon } from '@phosphor-icons/react/CheckCircle'
import { Arrow } from '../components/Icons'
import ContactButton from '../components/ContactButton'
import HeroBackground from '../components/HeroBackground'
import ServiceIcon from '../components/ServiceIcon'
import { FRAMEWORK, HERO_SUPPORT, HERO_TEXT, SERVICES } from '../data/content'

const featured = SERVICES.filter((service) => service.heroLabel)

export default function Hero() {
  const visualRef = useRef(null)

  return (
    <section className="hero" id="top">
      <HeroBackground visualRef={visualRef} />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow" data-reveal>
            {FRAMEWORK}
          </p>
          <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
            Simplify Your Business. <span>Automate What <span className="accent">Slows You Down.</span></span>
          </h1>
          <p className="hero__lead" data-reveal style={{ '--d': '.1s' }}>
            {HERO_TEXT}
          </p>
          <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
            <ContactButton className="btn btn--primary">
              Request a Demo <Arrow />
            </ContactButton>
            <a className="btn btn--secondary" href="/solutions/">
              Explore Our Solutions
            </a>
          </div>
        </div>

        <div className="hero__visual">
          {/* Only the globe captures drag events. Its service links stay independent. */}
          <div className="hero__globe" ref={visualRef} aria-hidden="true" />
          <ul className="hero__services" aria-label="Featured services">
            {featured.map(({ slug, heroLabel }) => (
              <li key={slug}>
                <a className="hero__service" href={`/services/#${slug}`}>
                  <span className="hero__service-icon">
                    <ServiceIcon slug={slug} />
                  </span>
                  <span className="hero__service-name">{heroLabel}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="hero__proof" data-reveal style={{ '--d': '.2s' }}>
          {HERO_SUPPORT.map((text) => (
            <li key={text}>
              <CheckCircleIcon className="icon" weight="duotone" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
