import { useRef } from 'react'
import HeroBackground from './HeroBackground'

// Opening band of every inner page: breadcrumb, eyebrow, the page's H1 and its intro (children),
// with the homepage globe turning at the right edge on wide screens.
export default function PageHeader({ crumb, eyebrow, title, children }) {
  const visualRef = useRef(null)

  return (
    <section className="page-hero" id="top">
      <HeroBackground visualRef={visualRef} />
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href="/">Home</a>
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h1 className="page-hero__title" data-reveal style={{ '--d': '.05s' }}>
          {title}
        </h1>
        {children && (
          <div className="page-hero__body" data-reveal style={{ '--d': '.1s' }}>
            {children}
          </div>
        )}
      </div>
      <div className="page-hero__visual" ref={visualRef} aria-hidden="true" />
    </section>
  )
}
