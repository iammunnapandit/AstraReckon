import './App.css'
import Header from './components/Header'
import useReveal from './hooks/useReveal'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
// Temporarily hidden while the sections above and the Footer are finalised — uncomment to restore.
// import Why from './sections/Why'
// import Expertise from './sections/Expertise'
// import Process from './sections/Process'
// import Industries from './sections/Industries'
// import CaseStudies from './sections/CaseStudies'
// import Testimonials from './sections/Testimonials'
// import Stats from './sections/Stats'
// import Faq from './sections/Faq'
// import FinalCta from './sections/FinalCta'
import Footer from './sections/Footer'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        {/* Temporarily hidden — uncomment together with the imports above.
            When restoring FinalCta, remove id="contact" from the footer CTA band (Footer.jsx).
        <Why />
        <Expertise />
        <Process />
        <Industries />
        <CaseStudies />
        <Testimonials />
        <Stats />
        <Faq />
        <FinalCta />
        */}
      </main>
      <Footer />
    </>
  )
}
