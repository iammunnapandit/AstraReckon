import Photo from '../components/Photo'
import { EXPERTISE } from '../data/content'

export default function Expertise() {
  return (
    <section className="section section--alt" id="expertise">
      <div className="container grid tech">
        <div className="tech__intro">
          <p className="label" data-reveal>Technology</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>Technology built for what’s next.</h2>
          <p className="body" data-reveal style={{ '--d': '.1s' }}>
            We choose proven tools that fit the problem, the team that will maintain them and the scale you are
            planning for.
          </p>
          <Photo
            name="expertise"
            className="tech__photo"
            sizes="(max-width: 1024px) 100vw, 40vw"
            alt="Server racks with networking cables in a data centre"
          />
        </div>

        <dl className="tech__list">
          {EXPERTISE.map(([group, items], i) => (
            <div className="tech__row" key={group} data-reveal style={{ '--d': `${i * 0.05}s` }}>
              <dt>{group}</dt>
              <dd>
                {items.map((t, j) => (
                  <span key={t}>
                    {t}
                    {j < items.length - 1 && <span className="tech__sep" aria-hidden="true"> · </span>}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
