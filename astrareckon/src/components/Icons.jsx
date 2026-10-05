// Line icons drawn to Lucide's 24px grid and 1.5px stroke. Monochrome; they inherit text colour.
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function Arrow({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

export function IconChevronDown({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function IconMenu({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}

export function IconClose({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function IconMail({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function IconCheck({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

// Four-point star from the logo mark. Filled, so it reads at small sizes.
export function Sparkle({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c.6 4.6 2.4 7.4 10 10-7.6 2.6-9.4 5.4-10 10-.6-4.6-2.4-7.4-10-10 7.6-2.6 9.4-5.4 10-10Z" />
    </svg>
  )
}

// Practice icons for the About section
export function IconCode({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  )
}

export function IconLayers({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3 2.5 8 12 13l9.5-5L12 3Z" />
      <path d="m2.5 12.5 9.5 5 9.5-5" />
      <path d="m2.5 17 9.5 5 9.5-5" />
    </svg>
  )
}

export function IconWorkflow({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    </svg>
  )
}

export function IconTrendUp({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M22 7 13.5 15.5l-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  )
}

export function IconDevices({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M14 16H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" />
      <path d="M7 20h6M10 16v4" />
      <rect x="16" y="10" width="6" height="11" rx="1.5" />
    </svg>
  )
}

export function IconCompass({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z" />
    </svg>
  )
}

export function IconArrowUp({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  )
}

// Plus that becomes a minus: the vertical stroke is hidden when the parent is open.
export function IconPlusMinus({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M5 12h14" />
      <path className="icon-pm__v" d="M12 5v14" />
    </svg>
  )
}
