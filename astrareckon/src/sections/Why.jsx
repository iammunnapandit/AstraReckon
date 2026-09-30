import Photo from '../components/Photo'
import { DIFFERENTIATORS } from '../data/content'

export default function Why() {
  return (
    <section className="section section--rule" id="why">
      <div className="container">
        <div className="grid head">
          <div className="head__main">
            <p className="label" data-reveal>Why AstraReckon</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>Technology that delivers beyond the code.</h2>
          </div>
          <p className="lead head__aside" data-reveal style={{ '--d': '.1s' }}>
            Good software comes from understanding the business as well as the technology. That is how we work on
            every engagement.
          </p>
        </div>

        <Photo
          name="why"
          className="why__photo"
          sizes="(max-width: 1320px) 100vw, 1280px"
          position="50% 35%"
          alt="Two engineers reviewing application code together at a laptop"
        />

        <ol className="why__list">
          {DIFFERENTIATORS.map(([title, text], i) => (
            <li key={title} data-reveal style={{ '--d': `${i * 0.05}s` }}>
              <span className="num">0{i + 1}</span>
              <h3 className="why__title">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
