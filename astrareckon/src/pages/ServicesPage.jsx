import PageHeader from '../components/PageHeader'
import ServiceIcon from '../components/ServiceIcon'
import { Arrow } from '../components/Icons'
import ServicesDetail from '../sections/ServicesDetail'
import FinalCta from '../sections/FinalCta'
import { SERVICES, SERVICES_INTRO } from '../data/content'

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        eyebrow="Our Services"
        title={
          <>
            Custom Software, ERP &amp; <span className="accent">Automation Services.</span>
          </>
        }
      >
        <p className="lead">{SERVICES_INTRO}</p>
        <ul className="page-hero__jump" aria-label="Jump to a service">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`}>
                <ServiceIcon slug={s.slug} />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>
      <ServicesDetail />
      <div className="container svc-next" data-reveal>
        <a className="btn btn--secondary" href="/solutions/">
          Explore Our Solutions <Arrow />
        </a>
      </div>
      <FinalCta tight />
    </>
  )
}
