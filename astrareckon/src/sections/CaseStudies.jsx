import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { CASE_STUDIES } from '../data/content'

// Results stay hidden until a real, verified figure replaces the "[Verified outcome …]" placeholder.
const hasResult = (c) => Boolean(c.result) && !c.result.startsWith('[')

function Badge({ c }) {
  return c.placeholder ? <span className="work-badge">Sample project</span> : null
}

function Tech({ items }) {
  return (
    <ul className="work-tech" aria-label="Technology">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

// Featured case as a wide split card, the others as a pair of photo cards beneath it.
export default function CaseStudies() {
  const [featured, ...rest] = CASE_STUDIES

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="grid sec-head">
          <div className="sec-head__main">
            <p className="eyebrow" data-reveal>Our Work</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology in <span className="accent">action.</span>
            </h2>
          </div>
          <p className="lead sec-head__aside" data-reveal style={{ '--d': '.1s' }}>
            The kind of problems we solve — connected ERP platforms, business software and digital growth.
          </p>
        </div>

        <article className="work-feature" data-reveal>
          <div className="work-feature__media">
            <Photo
              name={featured.photo}
              alt={featured.alt}
              reveal={false}
              className="work-feature__photo"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <Badge c={featured} />
          </div>
          <div className="work-feature__body">
            <p className="work-meta">{featured.industry}</p>
            <h3 className="work-feature__title">{featured.title}</h3>
            <dl className="work-facts">
              <div>
                <dt>Challenge</dt>
                <dd>{featured.challenge}</dd>
              </div>
              <div>
                <dt>Solution</dt>
                <dd>{featured.solution}</dd>
              </div>
              {hasResult(featured) && (
                <div>
                  <dt>Result</dt>
                  <dd className="work-result">{featured.result}</dd>
                </div>
              )}
            </dl>
            <Tech items={featured.tech} />
            <a className="work-link" href="#contact">
              Discuss a similar project <Arrow />
            </a>
          </div>
        </article>

        <div className="work-grid">
          {rest.map((c, i) => (
            // reveal sits on a wrapper so it doesn't fight the card's own hover transition
            <div key={c.title} data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <article className="work-card">
                <div className="work-card__media">
                  <Photo
                    name={c.photo}
                    alt={c.alt}
                    reveal={false}
                    className="work-card__photo"
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <Badge c={c} />
                </div>
                <div className="work-card__body">
                  <p className="work-meta">{c.industry}</p>
                  <h3 className="work-card__title">{c.title}</h3>
                  <p className="work-card__text">{c.solution}</p>
                  {hasResult(c) && <p className="work-result">{c.result}</p>}
                  <Tech items={c.tech} />
                  <a className="work-link" href="#contact">
                    Discuss a similar project <Arrow />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
