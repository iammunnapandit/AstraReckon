import { Arrow, Sparkle } from '../components/Icons'
import Photo from '../components/Photo'
import { SERVICES } from '../data/content'

// The four core practices, straight from the services list
const PILLARS = SERVICES.slice(0, 4)

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="grid about__head">
          <div className="about__intro">
            <p className="eyebrow" data-reveal>About AstraReckon</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology built around <span className="accent">your business.</span>
            </h2>
          </div>
          <div className="about__text">
            <p className="lead" data-reveal style={{ '--d': '.1s' }}>
              AstraReckon is a technology consulting and software engineering company. We design, build and modernize
              the software businesses run on — custom applications, ERP systems, automation and digital platforms.
            </p>
            <p className="body" data-reveal style={{ '--d': '.15s' }}>
              We work as an extension of your team: understanding the business first, engineering the right solution,
              and staying on as a long-term partner as you grow.
            </p>
            <a className="btn btn--primary about__cta" href="mailto:astrareckon@gmail.com" data-reveal style={{ '--d': '.2s' }}>
              Talk to our team <Arrow />
            </a>
          </div>
        </div>

        {/* Wide brand banner: photo under a navy wash, the logo tagline set on top */}
        <div className="about__banner" data-reveal="image">
          <Photo
            name="hero"
            className="about__photo"
            reveal={false}
            sizes="(max-width: 1360px) 100vw, 1280px"
            alt="Technology professional with a tablet walking past illuminated server racks"
          />
          <figure className="about__promise">
            <Sparkle className="icon about__promise-star" />
            <blockquote>Growth through innovation, made simple.</blockquote>
            <figcaption>The AstraReckon promise</figcaption>
          </figure>
        </div>

        <ul className="about__pillars">
          {PILLARS.map(({ title, text }, i) => (
            <li key={title} data-reveal style={{ '--d': `${i * 0.06}s` }}>
              <span className="about__pillar-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
