import { Arrow, IconMail, Sparkle } from '../components/Icons'
import Photo from '../components/Photo'

const EMAIL = 'astrareckon@gmail.com'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container grid about__grid">
        {/* Two-photo composition: corporate towers, the engineering team overlapping its corner */}
        <div className="about__media" data-reveal="image">
          <Photo
            name="about-city"
            className="about__img about__img--main"
            reveal={false}
            sizes="(max-width: 1024px) 90vw, 40vw"
            alt="Glass corporate towers seen from street level"
          />
          <Photo
            name="about-team"
            className="about__img about__img--sub"
            reveal={false}
            sizes="(max-width: 1024px) 50vw, 22vw"
            alt="Software engineers working at their desks in a bright office"
          />
          <figure className="about__badge">
            <Sparkle className="icon about__badge-star" />
            <blockquote>Growth through innovation, made simple.</blockquote>
          </figure>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal>About AstraReckon</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
            Technology built around <span className="accent">your business.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            AstraReckon is a technology consulting and software engineering company. We design, build and modernize
            the software businesses run on — custom applications, ERP systems, automation and digital platforms.
          </p>
          <p className="body" data-reveal style={{ '--d': '.15s' }}>
            We work as an extension of your team: understanding the business first, engineering the right solution,
            and staying on as a long-term partner as you grow.
          </p>

          <div className="about__actions" data-reveal style={{ '--d': '.2s' }}>
            <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
              Talk to our team <Arrow />
            </a>
            <a className="about__mail" href={`mailto:${EMAIL}`}>
              <IconMail /> {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
