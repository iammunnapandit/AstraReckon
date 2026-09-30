import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container grid about__grid">
        <div className="about__copy">
          <p className="label" data-reveal>About AstraReckon</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>Technology built around your business.</h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            AstraReckon is a technology consulting and software engineering company. We design, build and modernize
            the software businesses run on — custom applications, ERP systems, automation and digital platforms.
          </p>
          <p className="body" data-reveal style={{ '--d': '.15s' }}>
            We work as an extension of your team: understanding the business first, engineering the right solution,
            and staying on as a long-term partner as you grow.
          </p>
          <a href="#services" className="link" data-reveal style={{ '--d': '.2s' }}>Learn More <Arrow /></a>
        </div>
        <Photo
          name="about"
          className="about__photo"
          sizes="(max-width: 1024px) 100vw, 50vw"
          alt="Product team planning a software project around a table with laptops and a wall of notes"
        />
      </div>
    </section>
  )
}
