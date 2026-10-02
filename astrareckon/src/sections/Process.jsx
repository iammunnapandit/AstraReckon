import { useEffect, useRef } from 'react'
import { IconCheck } from '../components/Icons'
import { PROCESS } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// What every engagement includes — same commitments as the FAQ answers
const ASSURANCES = [
  ['Clear scope', 'Agree priorities and delivery approach around your requirements.'],
  ['Collaborative delivery', 'Review progress and guide decisions as the solution takes shape.'],
  ['Support after launch', 'Plan enhancements and improvements around your evolving needs.'],
]

// Timeline whose connecting line fills (blue → gold) as the section scrolls into view;
// each step's node turns navy once the line reaches it.
export default function Process() {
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
      // 0 when the timeline's top is at 85% of the screen, 1 once it reaches 45%
      const p = still ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.4)))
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
          <p className="lead sec-head__aside" data-reveal style={{ '--d': '.1s' }}>
            Understand the process, identify opportunities, plan the approach, build and integrate, then support continued improvement.
          </p>
        </div>

        <ol className="timeline" ref={listRef}>
          {PROCESS.map(([title, text], i) => (
            <li key={title} className="timeline__step">
              <span className="timeline__node">{pad(i + 1)}</span>
              <span className="timeline__line" aria-hidden="true" />
              <h3 className="timeline__title">{title}</h3>
              <p className="timeline__text">{text}</p>
            </li>
          ))}
        </ol>

        <ul className="process__notes" data-reveal>
          {ASSURANCES.map(([title, text]) => (
            <li key={title}>
              <IconCheck className="icon process__check" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
