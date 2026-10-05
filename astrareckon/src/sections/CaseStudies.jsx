import ContactButton from '../components/ContactButton'
import { Arrow, ArrowUpRight } from '../components/Icons'
import Photo from '../components/Photo'
import { CASE_STUDIES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Solution Showcase. Concept cards share row tracks (CSS subgrid), so titles, facts and links
// line up across a row. On the Solutions page the page header carries the heading (`showHead` off).
export default function CaseStudies({ showHead = true }) {
  return (
    <section className="section solutions-showcase" id="work">
      <div className="container">
        {showHead && (
          <div className="grid sec-head">
            <div className="sec-head__main">
              <p className="eyebrow" data-reveal>Our Work</p>
              <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
                Solution <span className="accent">Showcase.</span>
              </h2>
            </div>
          </div>
        )}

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

              <p className="solution-card__meta">
                <span>{pad(index + 1)}</span>
                <span className="solution-card__label">Solution Concept</span>
              </p>
              <h3 className="solution-card__title">{item.title}</h3>

              <dl className="solution-card__facts">
                <div>
                  <dt>Challenge</dt>
                  <dd>{item.challenge}</dd>
                </div>
                <div>
                  <dt>Solution</dt>
                  <dd>{item.solution}</dd>
                </div>
                <div className="solution-card__outcome">
                  <dt>Potential outcome</dt>
                  <dd>{item.outcome}</dd>
                </div>
              </dl>

              <div className="solution-card__links">
                <ContactButton className="solution-card__link" service={item.title}>
                  Discuss Your Project <Arrow />
                </ContactButton>
                {item.url && (
                  <a className="solution-card__link solution-card__link--quiet" href={item.url} target="_blank" rel="noreferrer">
                    View concept <ArrowUpRight />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
