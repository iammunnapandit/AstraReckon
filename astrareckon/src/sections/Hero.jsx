import { Arrow, IconCheck } from '../components/Icons'
import HeroBackground from '../components/HeroBackground'
// Previous video background — swap back by restoring this import and the <video> below.
// import heroVideo from '../assets/video/abstract-background.mp4'

// The three-step supporting line from the approved business positioning.
const PROOF = ['Understand the problem', 'Design the solution', 'Build for growth']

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
          Business technology solutions
        </p>
        <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
          Simplify Your Business. <span className="hero__accent">Automate What Slows You Down.</span>
        </h1>
        <p className="hero__lead" data-reveal style={{ '--d': '.1s' }}>
          AstraReckon turns complex, manual processes into connected digital solutions through custom software, system
          integration, business automation, ERP and practical AI.
        </p>
        <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
          <a className="btn btn--primary" href="#contact">Talk to Our Experts <Arrow /></a>
          <a className="btn btn--secondary" href="#services">Explore Our Solutions</a>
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
