import { PROCESS } from '../data/content'

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="grid head">
          <div className="head__main">
            <p className="label" data-reveal>Our process</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>From idea to impact.</h2>
          </div>
          <p className="lead head__aside" data-reveal style={{ '--d': '.1s' }}>
            A clear, collaborative delivery model — so you always know what is being built, why, and what comes next.
          </p>
        </div>

        <ol className="steps">
          {PROCESS.map(([title, text], i) => (
            <li key={title} className="step" data-reveal style={{ '--d': `${i * 0.05}s` }}>
              <span className="step__num">0{i + 1}</span>
              <h3 className="step__title">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
