import { TESTIMONIALS } from '../data/content'

// Only real, approved quotes belong here. Until then the slots are marked as placeholders.
export default function Testimonials() {
  const [main, ...others] = TESTIMONIALS
  return (
    <section className="section section--rule" id="testimonials">
      <div className="container grid quotes">
        <div className="quotes__head">
          <p className="label" data-reveal>Client perspective</p>
          <p className="placeholder-note" data-reveal>Placeholder — add verified client quotes</p>
        </div>

        <figure className="quote quote--main" data-reveal>
          <blockquote>{main.quote}</blockquote>
          <figcaption>
            <strong>{main.name}</strong>
            <span>{main.role}, {main.company}</span>
          </figcaption>
        </figure>

        <div className="quotes__more">
          {others.map((t) => (
            <figure key={t.name} className="quote" data-reveal>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.role}, {t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
