import Flow from '../components/Flow'
import PageHeader from '../components/PageHeader'
import Process from '../sections/Process'
import FinalCta from '../sections/FinalCta'

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        crumb="How We Work"
        eyebrow="How We Work"
        title={
          <>
            From Business Problem to <span className="accent">Business Solution.</span>
          </>
        }
      >
        <Flow className="flow--hero" />
      </PageHeader>
      <Process page />
      <FinalCta tight />
    </>
  )
}
