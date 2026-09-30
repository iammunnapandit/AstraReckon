import { Arrow } from '../components/Icons'
import heroVideo from '../assets/video/data-matrix.mp4'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <video
        className="hero__video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="container hero__inner">
        <p className="hero__eyebrow" data-reveal>Technology consulting &amp; software engineering</p>
        <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
          Technology that moves your business forward.
        </h1>
        <p className="hero__lead" data-reveal style={{ '--d': '.1s' }}>
          AstraReckon helps businesses build, modernize and scale with custom software, ERP solutions, automation and
          digital technology.
        </p>
        <div className="hero__ctas" data-reveal style={{ '--d': '.15s' }}>
          <a className="btn btn--light" href="#contact">Get Started <Arrow /></a>
          <a className="btn btn--ghost" href="#services">Explore Our Services</a>
        </div>
      </div>
    </section>
  )
}
