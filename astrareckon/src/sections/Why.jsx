import { useEffect, useRef, useState } from 'react'
import Photo from '../components/Photo'
import { DIFFERENTIATORS } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Dark section: the intro and photo stay pinned on the left while the reasons scroll past on
// the right. The reason crossing the middle of the screen is the highlighted one.
export default function Why() {
  const listRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const items = [...listRef.current.children]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(items.indexOf(e.target))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="section section--dark why" id="why">
      <div className="container grid why__grid">
        <div className="why__intro">
          <p className="eyebrow" data-reveal>Why AstraReckon</p>
          <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
            Technology that delivers <span className="accent">beyond the code.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '.1s' }}>
            Good software comes from understanding the business as well as the technology. That is how we work on
            every engagement.
          </p>
          <Photo
            name="why"
            className="why__photo"
            sizes="(max-width: 1024px) 100vw, 40vw"
            position="50% 35%"
            alt="Two engineers reviewing application code together at a laptop"
          />
        </div>

        <ol className="why__list" ref={listRef}>
          {DIFFERENTIATORS.map(([title, text], i) => (
            <li key={title} className={`why__item ${active === i ? 'is-active' : ''}`}>
              <span className="why__num">{pad(i + 1)}</span>
              <div>
                <h3 className="why__title">{title}</h3>
                <p className="why__text">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
