import { useRef } from 'react'
import { Arrow, IconCheck, IconLayers, IconWorkflow, Sparkle } from '../components/Icons'
import ContactButton from '../components/ContactButton'
import HeroBackground from '../components/HeroBackground'
import { FRAMEWORK, HERO_SUPPORT, HERO_TEXT } from '../data/content'
// Previous video background — swap back by restoring this import and the <video> below.
// import heroVideo from '../assets/video/abstract-background.mp4'

// Glass chips floating around the globe: integration → automation → intelligence (doc 3, hero visual)
const CHIPS = [
  ['a', IconLayers, 'System Integration', 'API integration'],
  ['b', IconWorkflow, 'Business Automation', 'Workflow automation'],
  ['c', Sparkle, 'AI & WhatsApp Automation', 'AI business assistants'],
]

export default function Hero() {
  const visualRef = useRef(null)

  return (
    <section className="hero" id="top">
      <HeroBackground visualRef={visualRef} />
      {/* <video
        className="hero__video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
      /> */}

      <div className="container grid hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow" data-reveal>
            {FRAMEWORK}
          </p>
          <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
            Simplify Your Business. <span className="hero__accent">Automate What Slows You Down.</span>
          </h1>
          <p className="hero__lead" data-reveal style={{ '--d': '.1s' }}>
            {HERO_TEXT}
          </p>
          <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
            <ContactButton className="btn btn--primary">
              Talk to Our Experts <Arrow />
            </ContactButton>
            <a className="btn btn--secondary" href="/solutions/">
              Explore Our Solutions
            </a>
          </div>
          <ul className="hero__proof" data-reveal style={{ '--d': '.2s' }}>
            {HERO_SUPPORT.map((p) => (
              <li key={p}>
                <IconCheck className="icon hero__proof-check" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* The globe is drawn on the background canvas, centred on this box; the box takes the drag */}
        <div className="hero__visual" ref={visualRef} aria-hidden="true">
          {CHIPS.map(([key, Icon, title, text]) => (
            <div key={key} className={`hero-chip hero-chip--${key}`}>
              <span className="hero-chip__icon">
                <Icon />
              </span>
              <span className="hero-chip__text">
                <b>{title}</b>
                <small>{text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
