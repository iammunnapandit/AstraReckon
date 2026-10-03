import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { CASE_STUDIES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

export default function CaseStudies() {
  return (
    <section className="section solutions-showcase" id="work">
      <div className="container">
        <div className="solutions-showcase__intro">
          <p className="eyebrow" data-reveal>Solution Concepts</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
            Practical ideas for <span className="accent">real business challenges.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            These concepts illustrate how connected software and automation can address common operational needs.
          </p>
        </div>

        <div className="solutions-showcase__grid">
          {CASE_STUDIES.map((item, index) => (
            <article
              key={item.title}
              className="solution-card"
              data-reveal
              style={{ '--d': `${index * 0.08}s` }}
            >
              <div className="solution-card__media">
                <Photo
                  name={item.photo}
                  alt={item.alt}
                  reveal={false}
                  className="solution-card__photo"
                  sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="solution-card__body">
                <p className="solution-card__meta">
                  <span>{pad(index + 1)}</span>
                  <span>{item.industry}</span>
                  <span className="solution-card__label">Solution Concept</span>
                </p>
                <h3 className="solution-card__title">{item.title}</h3>

                <dl className="solution-card__facts">
                  <div>
                    <dt>Challenge</dt>
                    <dd>{item.challenge}</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>{item.solution}</dd>
                  </div>
                </dl>

                <div className="solution-card__foot">
                  <ul className="solution-card__capabilities" aria-label="Capabilities">
                    {item.tech.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  {item.url && (
                    <a
                      className="solution-card__link"
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View CRM concept <Arrow />
                    </a>
                  )}
                  <a className="solution-card__link" href="#contact">
                    Discuss a similar need <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
