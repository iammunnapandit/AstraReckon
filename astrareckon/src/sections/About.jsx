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
            <blockquote>Understand the business. Build the right solution.</blockquote>
          </figure>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal>About AstraReckon</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
            Technology Built Around <span className="accent">Your Business.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            AstraReckon helps businesses simplify operations, automate repetitive processes, connect existing systems
            and build software around the way they actually work.
          </p>
          <p className="body" data-reveal style={{ '--d': '.15s' }}>
            We work with businesses managing manual processes, spreadsheets, disconnected systems or software that no
            longer fits. We understand the problem first, choose a practical approach and improve the solution as the
            business grows.
          </p>

          <div className="about__actions" data-reveal style={{ '--d': '.2s' }}>
            <a className="btn btn--primary" href="#services">
              Discover AstraReckon <Arrow />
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
