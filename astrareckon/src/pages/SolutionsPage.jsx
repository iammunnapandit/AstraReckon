import PageHeader from '../components/PageHeader'
import CaseStudies from '../sections/CaseStudies'
import Industries from '../sections/Industries'
import FinalCta from '../sections/FinalCta'
import { INTENDED_MESSAGE } from '../data/content'

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        crumb="Solutions"
        eyebrow="Solutions"
        title={
          <>
            Business <span className="accent">Solution Concepts.</span>
          </>
        }
      >
        <p className="lead">{INTENDED_MESSAGE}</p>
      </PageHeader>
      <CaseStudies showHead={false} />
      <Industries />
      <FinalCta />
    </>
  )
}
