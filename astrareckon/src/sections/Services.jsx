import { useState } from 'react'
import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { SERVICES } from '../data/content'

// Editorial list. On desktop, hovering or focusing a row swaps the photo in the sticky column.
export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="grid head">
          <div className="head__main">
            <p className="label" data-reveal>Our services</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>From business challenges to technology solutions.</h2>
          </div>
          <p className="lead head__aside" data-reveal style={{ '--d': '.1s' }}>
            Six ways we help businesses build, connect and grow with technology.
          </p>
        </div>

        <div className="grid svc">
          <ol className="svc__list">
            {SERVICES.map((s, i) => (
              <li key={s.title} data-reveal style={{ '--d': `${i * 0.04}s` }}>
                <a
                  href="#contact"
                  className={`svc__row arrow-move ${active === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="svc__num">0{i + 1}</span>
                  <span className="svc__main">
                    <span className="h3 svc__title">{s.title}</span>
                    <span className="svc__text">{s.text}</span>
                  </span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ol>

          <div className="svc__media" aria-hidden="true">
            <div className="svc__frame">
              {SERVICES.map((s, i) => (
                <Photo
                  key={s.photo}
                  name={s.photo}
                  alt=""
                  reveal={false}
                  className={`svc__photo ${active === i ? 'is-active' : ''}`}
                  sizes="40vw"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
