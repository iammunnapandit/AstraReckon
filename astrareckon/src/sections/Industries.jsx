import { useState } from 'react'
import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { INDUSTRIES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Expanding photo panels: hovering, focusing or tapping a panel opens it to show the description.
// Below 900px every panel is shown open as a stacked card.
export default function Industries() {
  const [active, setActive] = useState(0)

  return (
    <section className="section section--alt industries" id="industries">
      <div className="container">
        <div className="grid sec-head">
          <div className="sec-head__main">
            <p className="eyebrow" data-reveal>Business Domains</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology Across <span className="accent">Business Domains.</span>
            </h2>
          </div>
          <p className="lead sec-head__aside" data-reveal style={{ '--d': '.1s' }}>
            Solutions can be adapted to startups, SMEs, professional services, retail, trading and distribution, manufacturing, real estate, education and other growing businesses.
          </p>
        </div>

        <ul className="ind-panels" data-reveal>
          {INDUSTRIES.map(([name, text, img, alt], i) => {
            const open = active === i
            return (
              <li key={name} className={`ind-panel ${open ? 'is-active' : ''}`} onMouseEnter={() => setActive(i)}>
                <Photo
                  name={img}
                  alt={alt}
                  reveal={false}
                  className="ind-panel__photo"
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
                <span className="ind-panel__num">{pad(i + 1)}</span>
                <div className="ind-panel__body">
                  <h3 className="ind-panel__name">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                    >
                      {name}
                    </button>
                  </h3>
                  <div className="ind-panel__more">
                    <p>{text}</p>
                    {/* hidden (and so skipped by Tab) while the panel is closed */}
                    <a className="ind-panel__link" href="#contact">
                      Discuss your project <Arrow />
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
