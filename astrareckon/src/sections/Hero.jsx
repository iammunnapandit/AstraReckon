import { Arrow, IconCheck } from '../components/Icons'
import { DIFFERENTIATORS } from '../data/content'
import HeroBackground from '../components/HeroBackground'
// Previous video background — swap back by restoring this import and the <video> below.
// import heroVideo from '../assets/video/abstract-background.mp4'

// Three of the differentiators, shown as a short proof row under the CTAs
const PROOF = [0, 1, 4].map((i) => DIFFERENTIATORS[i][0])

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroBackground />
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

      <div className="container hero__inner">
        <p className="eyebrow" data-reveal>
          Technology consulting &amp; software engineering
        </p>
        <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
          Technology that moves your business <span className="hero__accent">forward.</span>
        </h1>
        <p className="hero__lead" data-reveal style={{ '--d': '.1s' }}>
          AstraReckon helps businesses build, modernize and scale with custom software, ERP solutions, automation and
          digital technology.
        </p>
        <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
          <a className="btn btn--primary" href="#contact">Get Started <Arrow /></a>
          <a className="btn btn--secondary" href="#services">Explore Our Services</a>
        </div>
        <ul className="hero__proof" data-reveal style={{ '--d': '.2s' }}>
          {PROOF.map((p) => (
            <li key={p}>
              <IconCheck className="icon hero__proof-check" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
