import PageHeader from '../components/PageHeader'
import About from '../sections/About'
import Why from '../sections/Why'
import FinalCta from '../sections/FinalCta'
import { POSITIONING } from '../data/content'

export default function AboutPage() {
  return (
    <>
      <PageHeader crumb="About" eyebrow="About" title="About AstraReckon">
        <p className="lead">{POSITIONING}</p>
      </PageHeader>
      <About full />
      <Why />
      <FinalCta />
    </>
  )
}
