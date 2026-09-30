import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { INDUSTRIES } from '../data/content'

export default function Industries() {
  return (
    <section className="section section--alt" id="industries">
      <div className="container">
        <div className="grid head">
          <div className="head__main">
            <p className="label" data-reveal>Industries</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology for the industries that keep business moving.
            </h2>
          </div>
          <p className="lead head__aside" data-reveal style={{ '--d': '.1s' }}>
            We understand how different sectors operate — and build the systems that help them run better.
          </p>
        </div>

        <ul className="ind">
          {INDUSTRIES.map(([name, text, img, alt], i) => (
            <li key={name} data-reveal style={{ '--d': `${(i % 3) * 0.05}s` }}>
              <a href="#contact" className="ind__item arrow-move">
                <Photo
                  name={img}
                  alt={alt}
                  reveal={false}
                  className="ind__photo"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                />
                <span className="ind__name">
                  {name}
                  <Arrow />
                </span>
                <span className="ind__text">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
