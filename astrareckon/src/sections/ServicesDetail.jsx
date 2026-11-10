import ContactButton from '../components/ContactButton'
import { Arrow, IconCheck } from '../components/Icons'
import Photo from '../components/Photo'
import ServiceIcon from '../components/ServiceIcon'
import { SERVICES } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Services page: one band per core service area, photo and copy alternating sides.
// Each band's id is the service slug, which the header submenu and footer link to.
export default function ServicesDetail() {
  return (
    <>
      {SERVICES.map(({ slug, title, summary, capabilities, photo, alt }, i) => (
        <section key={slug} id={slug} className={`section svc-detail ${i % 2 ? 'svc-detail--flip section--alt' : ''}`}>
          <div className="container grid svc-detail__grid">
            <Photo
              name={photo}
              alt={alt}
              className={`svc-detail__photo${slug === 'dynamics-365fo' ? ' svc-detail__photo--contain' : ''}`}
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="svc-detail__body">
              <p className="svc-detail__index" data-reveal>
                <span className="svc-detail__icon">
                  <ServiceIcon slug={slug} />
                </span>
                <span>
                  <b>{pad(i + 1)}</b> / {pad(SERVICES.length)}
                </span>
              </p>
              <h2 className="h2 svc-detail__title" data-reveal style={{ '--d': '.05s' }}>
                {title}
              </h2>
              <p className="lead" data-reveal style={{ '--d': '.1s' }}>
                {summary}
              </p>
              <ul className="svc-detail__caps" aria-label={`${title} capabilities`} data-reveal style={{ '--d': '.15s' }}>
                {capabilities.map((c) => (
                  <li key={c}>
                    <IconCheck className="icon" />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="svc-detail__actions" data-reveal style={{ '--d': '.2s' }}>
                <ContactButton className="btn btn--primary" service={title}>
                  Discuss Your Project <Arrow />
                </ContactButton>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
