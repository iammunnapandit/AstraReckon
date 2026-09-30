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

// Plus that becomes a minus: the vertical stroke is hidden when the parent is open.
export function IconPlusMinus({ className = 'icon' }) {
  return (
    <svg className={className} {...base}>
      <path d="M5 12h14" />
      <path className="icon-pm__v" d="M12 5v14" />
    </svg>
  )
}
