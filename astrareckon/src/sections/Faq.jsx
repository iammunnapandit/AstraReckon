import { useState } from 'react'
import { IconPlusMinus } from '../components/Icons'
import { FAQ } from '../data/content'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="container grid faq">
        <div className="faq__head">
          <p className="label" data-reveal>FAQ</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>Frequently asked questions.</h2>
          <p className="body" data-reveal style={{ '--d': '.1s' }}>
            Can’t find what you’re looking for? <a className="faq__contact" href="#contact">Talk to our team.</a>
          </p>
        </div>
        <div className="faq__list">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{q}</span>
                    <IconPlusMinus className="icon faq__icon" />
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="faq__answer" inert={!isOpen}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
