import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { CASE_STUDIES } from '../data/content'

function Facts({ c, full }) {
  return (
    <dl className="case__facts">
      <div><dt>Industry</dt><dd>{c.industry}</dd></div>
      <div><dt>Challenge</dt><dd>{c.challenge}</dd></div>
      <div><dt>Solution</dt><dd>{c.solution}</dd></div>
      {full && <div><dt>Result</dt><dd className="case__result">{c.result}</dd></div>}
      <div><dt>Technology</dt><dd>{c.tech.join(' · ')}</dd></div>
    </dl>
  )
}

export default function CaseStudies() {
  const [featured, ...rest] = CASE_STUDIES
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="grid head">
          <div className="head__main">
            <p className="label" data-reveal>Case studies</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>Technology in action.</h2>
          </div>
          <div className="head__aside" data-reveal style={{ '--d': '.1s' }}>
            <p className="placeholder-note">Demonstration projects — replace with approved client work</p>
          </div>
        </div>

        <article className="grid case case--featured">
          <Photo
            name={featured.photo}
            alt={featured.alt}
            className="case__photo"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
          <div className="case__body" data-reveal>
            <h3 className="h3 case__title">{featured.title}</h3>
            <Facts c={featured} full />
            <a href="#contact" className="link">View Case Study <Arrow /></a>
          </div>
        </article>

        <div className="cases__more">
          {rest.map((c) => (
            <article key={c.title} className="case" data-reveal>
              <Photo name={c.photo} alt={c.alt} reveal={false} className="case__photo" sizes="(max-width: 760px) 100vw, 50vw" />
              <h3 className="h3 case__title">{c.title}</h3>
              <Facts c={c} />
              <a href="#contact" className="link">View Case Study <Arrow /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
