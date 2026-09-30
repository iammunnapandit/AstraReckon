import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'

const CAPABILITIES = ['Custom Software', 'ERP Solutions', 'Business Automation', 'Digital Growth']

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container grid hero__grid">
        <div className="hero__copy">
          <p className="label" data-reveal>Technology consulting &amp; software engineering</p>
          <h1 className="h1 hero__title" data-reveal style={{ '--d': '.05s' }}>
            Technology that moves your business forward.
          </h1>
          <p className="lead hero__lead" data-reveal style={{ '--d': '.1s' }}>
            AstraReckon helps businesses build, modernize and scale with custom software, ERP solutions, automation
            and digital technology.
          </p>
          <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
            <a className="btn btn--primary" href="#contact">Get Started <Arrow /></a>
            <a className="btn btn--secondary" href="#services">Explore Our Services</a>
          </div>
        </div>

        <Photo
          name="hero"
          eager
          className="hero__photo"
          sizes="(max-width: 1024px) 100vw, 45vw"
          position="68% 50%"
          alt="Engineer reviewing systems on a tablet beside enterprise server racks in a data centre"
        />
      </div>

      <div className="container">
        <ul className="hero__meta" data-reveal style={{ '--d': '.2s' }}>
          {CAPABILITIES.map((c, i) => (
            <li key={c}>
              <span className="num">0{i + 1}</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
