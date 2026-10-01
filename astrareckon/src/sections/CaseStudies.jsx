import { useEffect, useRef, useState } from 'react'
import { Arrow } from '../components/Icons'
import Photo from '../components/Photo'
import { CASE_STUDIES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Results stay hidden until a real, verified figure replaces the "[Verified outcome …]" placeholder.
const hasResult = (c) => Boolean(c.result) && !c.result.startsWith('[')

// Keep in sync with the pinned-gallery media queries in App.css
const PINNED = '(min-width: 1025px) and (min-height: 600px)'

// Desktop: the section pins below the header and scrolling down slides the projects sideways,
// like walking along a gallery wall. Smaller or short screens get the same content as a list.
export default function CaseStudies() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const fillRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const pin = track.parentElement
    const items = [...track.querySelectorAll('.work-item')]
    const mq = window.matchMedia(PINNED)
    let headerH = 0
    let travel = 0
    let raf = 0

    const update = () => {
      raf = 0
      if (!mq.matches) return
      const top = section.getBoundingClientRect().top
      const p = travel ? Math.min(1, Math.max(0, (headerH - top) / travel)) : 0
      track.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`
      fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      // the project nearest the middle of the screen is the current one
      const mid = pin.clientWidth / 2
      let current = 0
      let nearest = Infinity
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.left + r.width / 2 - mid)
        if (d < nearest) {
          nearest = d
          current = i
        }
      })
      setActive(current)
    }

    // The section is made exactly tall enough for the track to travel its full width
    const measure = () => {
      if (!mq.matches) {
        section.style.removeProperty('height')
        track.style.removeProperty('transform')
        return
      }
      headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0
      travel = Math.max(0, track.offsetWidth - pin.clientWidth)
      section.style.height = `${pin.offsetHeight + travel}px`
      update()
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    // Tabbing to a link in an off-screen project scrolls the page until that project is in view
    const onFocus = (e) => {
      const item = e.target.closest('.work-item')
      if (!mq.matches || !item) return
      const x = Math.min(travel, Math.max(0, item.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)))
      const top = section.getBoundingClientRect().top + window.scrollY - headerH + x
      window.scrollTo({ top, behavior: 'instant' })
    }

    // Photos in the clipped, off-screen part of the track never come near the viewport, so lazy
    // loading would leave them blank until they slide in. Start them once the section is close.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        section.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = 'eager'
        })
        io.disconnect()
      },
      { rootMargin: '1200px 0px' },
    )
    io.observe(section)

    const ro = new ResizeObserver(measure)
    ro.observe(pin)
    ro.observe(track)
    mq.addEventListener('change', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('focusin', onFocus)
    measure()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      mq.removeEventListener('change', measure)
      window.removeEventListener('scroll', onScroll)
      track.removeEventListener('focusin', onFocus)
      section.style.removeProperty('height')
      track.style.removeProperty('transform')
    }
  }, [])

  return (
    <section className="section work" id="work" ref={sectionRef}>
      <div className="work__pin">
        <div className="work__track" ref={trackRef}>
          <div className="work__intro">
            <p className="eyebrow" data-reveal>Our Work</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              Technology in <span className="accent">action.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--d': '.1s' }}>
              The kind of problems we solve — connected ERP platforms, business software and digital growth.
            </p>
            <p className="work__hint" data-reveal style={{ '--d': '.15s' }} aria-hidden="true">
              Scroll to explore <Arrow />
            </p>
          </div>

          {CASE_STUDIES.map((c, i) => (
            <article key={c.title} className="work-item" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <div className="work-item__media">
                <Photo
                  name={c.photo}
                  alt={c.alt}
                  reveal={false}
                  className="work-item__photo"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                />
              </div>
              <div className="work-item__body">
                <p className="work-item__meta">
                  <span className="work-item__num">{pad(i + 1)}</span>
                  <span className="work-item__industry">{c.industry}</span>
                  {c.placeholder && <span className="work-item__flag">Sample project</span>}
                </p>
                <h3 className="work-item__title">{c.title}</h3>
                <dl className="work-item__facts">
                  <div>
                    <dt>Challenge</dt>
                    <dd>{c.challenge}</dd>
                  </div>
                  <div>
                    <dt>Solution</dt>
                    <dd>{c.solution}</dd>
                  </div>
                  {hasResult(c) && (
                    <div>
                      <dt>Result</dt>
                      <dd className="work-result">{c.result}</dd>
                    </div>
                  )}
                </dl>
                <div className="work-item__foot">
                  <ul className="work-tech" aria-label="Technology">
                    {c.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a className="work-link" href="#contact">
                    Discuss a similar project <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work__bar" aria-hidden="true">
          <span className="work__count">
            <b>{pad(active + 1)}</b> / {pad(CASE_STUDIES.length)}
          </span>
          <span className="work__line">
            <span ref={fillRef} />
          </span>
        </div>
      </div>
    </section>
  )
}
