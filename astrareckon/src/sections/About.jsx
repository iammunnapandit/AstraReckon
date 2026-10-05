import { Arrow, IconMail, Sparkle } from '../components/Icons'
import ContactButton from '../components/ContactButton'
import Photo from '../components/Photo'
import { ABOUT_TEXT, CONTACT_EMAIL, VALUES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Homepage: the opening two paragraphs and a link to the About page.
// About page (`full`): every paragraph plus the approach / values row.
export default function About({ full = false }) {
  const [lead, ...rest] = ABOUT_TEXT
  const body = full ? rest : rest.slice(0, 1)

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
            <blockquote>{VALUES[0][0]}</blockquote>
          </figure>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal>About AstraReckon</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
            Technology Built Around <span className="accent">Your Business.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            {lead}
          </p>
          {body.map((text, i) => (
            <p key={text} className="body" data-reveal style={{ '--d': `${0.15 + i * 0.05}s` }}>
              {text}
            </p>
          ))}

          <div className="about__actions" data-reveal style={{ '--d': '.2s' }}>
            {full ? (
              <ContactButton className="btn btn--primary">
                Talk to Our Experts <Arrow />
              </ContactButton>
            ) : (
              <a className="btn btn--primary" href="/about/">
                Discover AstraReckon <Arrow />
              </a>
            )}
            <a className="about__mail" href={`mailto:${CONTACT_EMAIL}`}>
              <IconMail /> {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      {full && (
        <div className="container values">
          <p className="eyebrow" data-reveal>
            Approach / Values
          </p>
          <ol className="values__grid">
            {VALUES.map(([title, text], i) => (
              <li key={title} className="value" data-reveal style={{ '--d': `${i * 0.06}s` }}>
                <span className="value__num">{pad(i + 1)}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
