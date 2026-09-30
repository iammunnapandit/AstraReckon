import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'

export default function FinalCta() {
  return (
    <section className="section section--alt" id="contact">
      <div className="container grid cta">
        <div className="cta__copy">
          <p className="label" data-reveal>Start a conversation</p>
          <h2 className="h1 cta__title" data-reveal style={{ '--d': '.05s' }}>Ready to build what’s next?</h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            Let’s turn your business challenge into a technology solution. Tell us what you are working on and we
            will suggest a sensible next step.
          </p>
          <div className="cta__actions" data-reveal style={{ '--d': '.15s' }}>
            <a className="btn btn--primary" href="mailto:astrareckon@gmail.com?subject=New%20project">
              Talk to AstraReckon <Arrow />
            </a>
            <a className="cta__mail" href="mailto:astrareckon@gmail.com">astrareckon@gmail.com</a>
          </div>
        </div>
        <Photo
          name="process"
          className="cta__photo"
          sizes="(max-width: 1024px) 100vw, 40vw"
          position="40% 50%"
          alt="Product designer connecting app screens on a user-journey wall"
        />
      </div>
    </section>
  )
}
