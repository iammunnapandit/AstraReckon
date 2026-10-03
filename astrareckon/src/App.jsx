/*  */import './App.css'
import Header from './components/Header'
import useReveal from './hooks/useReveal'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Why from './sections/Why'
import Process from './sections/Process'
import Industries from './sections/Industries'
import CaseStudies from './sections/CaseStudies'
import FinalCta from './sections/FinalCta'
// Temporarily hidden until they are redesigned — uncomment to restore.
// import Expertise from './sections/Expertise'
// import Testimonials from './sections/Testimonials'
// import Stats from './sections/Stats'
// import Faq from './sections/Faq'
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
        <Why />
        {/* <Expertise /> */}
        <Process />
        <Industries />
        <CaseStudies />
        {/* <Testimonials /> */}
        {/* <Stats /> */}
        {/* <Faq /> */}
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
