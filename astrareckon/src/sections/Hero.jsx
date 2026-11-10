import { useRef } from 'react'
import { Arrow, IconCheck } from '../components/Icons'
import ContactButton from '../components/ContactButton'
import HeroBackground from '../components/HeroBackground'
import { FRAMEWORK, HERO_SUPPORT, HERO_TEXT } from '../data/content'
import customSoftwareIcon from '../assets/icons/services/custom-software.png'
import dynamics365Icon from '../assets/icons/services/dynamics-365fo.png'
import mobileApplicationsIcon from '../assets/icons/services/mobile-applications.png'
import aiAutomationIcon from '../assets/icons/services/ai-automation.png'
// Previous video background — swap back by restoring this import and the <video> below.
// import heroVideo from '../assets/video/abstract-background.mp4'

// Core services are positioned around the globe as a single, aligned set.
const SERVICES = [
  ['a', customSoftwareIcon, 'Custom Software'],
  ['b', dynamics365Icon, 'Dynamics 365FO'],
  ['c', mobileApplicationsIcon, 'Mobile Applications'],
  ['d', aiAutomationIcon, 'AI Automation'],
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
              Request a Demo <Arrow />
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
        <div className="hero__visual" ref={visualRef}>
          <ul className="hero__services" aria-label="Core services">
            {SERVICES.map(([key, icon, title]) => (
              <li key={key}>
                <span className="hero__service-icon">
                  <img src={icon} alt="" />
                </span>
                <b>{title}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
