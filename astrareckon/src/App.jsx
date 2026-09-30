import './App.css'
import Header from './components/Header'
import useReveal from './hooks/useReveal'
import Hero from './sections/Hero'
import About from './sections/About'
// Temporarily hidden while Header, Hero, About and Footer are finalised — uncomment to restore.
// import Services from './sections/Services'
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
        {/* Temporarily hidden — uncomment together with the imports above.
            When restoring FinalCta, remove id="contact" from the footer CTA band (Footer.jsx).
        <Services />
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
