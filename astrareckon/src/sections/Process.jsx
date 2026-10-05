import { useEffect, useRef } from 'react'
import ContactButton from '../components/ContactButton'
import Flow from '../components/Flow'
import { Arrow } from '../components/Icons'
import { FRAMEWORK, PROCESS } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Timeline whose connecting line fills (blue → gold) as the section scrolls into view;
// each step's node turns navy once the line reaches it.
// Homepage: heading + four-across timeline. How We Work page (`page`): the core framework
// pinned on the left, the eight steps running down the right.
export default function Process({ page = false }) {
  const listRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    const steps = [...list.children]
    const last = steps.length - 1
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const update = () => {
      raf = 0
      const r = list.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the list's top is at 85% of the screen; 1 after scrolling through the list
      // (or 40% of a screen, for a short list)
      const span = Math.max(vh * 0.4, r.height * 0.85)
      const p = still ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / span))
      const pos = p * last
      steps.forEach((s, i) => {
        s.style.setProperty('--fill', Math.min(1, Math.max(0, pos - i)).toFixed(3))
        s.classList.toggle('is-done', pos >= i - 0.001)
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const timeline = (
    <ol className={`timeline ${page ? 'timeline--vertical' : 'timeline--grid'}`} ref={listRef}>
      {PROCESS.map(([title, text], i) => (
        <li key={title} className="timeline__step">
          <span className="timeline__node">{pad(i + 1)}</span>
          <span className="timeline__line" aria-hidden="true" />
          <h3 className="timeline__title">{title}</h3>
          <p className="timeline__text">{text}</p>
        </li>
      ))}
    </ol>
  )

  // gold on the navy card of the How We Work page, navy on the homepage band
  const cta = (
    <ContactButton className={`btn ${page ? 'btn--gold' : 'btn--primary'}`}>
      Let&rsquo;s Discuss Your Requirement <Arrow />
    </ContactButton>
  )

  if (page) {
    return (
      <section className="section process process--page" id="process">
        <div className="container grid process__layout">
          <aside className="process__aside">
            <p className="eyebrow" data-reveal>Core framework</p>
            <p className="process__framework" data-reveal style={{ '--d': '.05s' }}>
              {FRAMEWORK.split(' • ').map((word) => (
                <span key={word}>{word}</span>
              ))}
            </p>
            <div data-reveal style={{ '--d': '.1s' }}>{cta}</div>
          </aside>
          <div className="process__steps">{timeline}</div>
        </div>
      </section>
    )
  }

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="grid sec-head">
          <div className="sec-head__main">
            <p className="eyebrow" data-reveal>Our Process</p>
            <h2 className="h2" data-reveal style={{ '--d': '.05s' }}>
              From Business Problem to <span className="accent">Business Solution.</span>
            </h2>
          </div>
          <div className="sec-head__aside" data-reveal style={{ '--d': '.1s' }}>
            <Flow />
          </div>
        </div>

        {timeline}

        <div className="process__cta" data-reveal>
          <p className="process__cta-text">{FRAMEWORK}</p>
          {cta}
        </div>
      </div>
    </section>
  )
}
