import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import Why from '../sections/Why'
import Process from '../sections/Process'
import Industries from '../sections/Industries'
import CaseStudies from '../sections/CaseStudies'
import FinalCta from '../sections/FinalCta'
// Temporarily hidden until they are redesigned — uncomment to restore.
// import Expertise from '../sections/Expertise'
// import Testimonials from '../sections/Testimonials'
// import Stats from '../sections/Stats'
// import Faq from '../sections/Faq'

export default function HomePage() {
  return (
    <>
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
      <FinalCta tight />
    </>
  )
}
