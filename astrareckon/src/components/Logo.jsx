import teamworkLogo from '../assets/brand/AstraReckon Teamwork Logo.png'
import logoLight from '../assets/brand/astrareckon-logo-light.png'

// The supplied teamwork logo includes the tagline and has a transparent background.
// Keep the light variant for dark surfaces where the supplied artwork would lose contrast.
export default function Logo({ light = false, className = '' }) {
  const src = light ? logoLight : teamworkLogo
  return (
    <img
      className={`logo ${!light ? 'logo--teamwork' : ''} ${className}`}
      src={src}
      width={light ? 540 : 2172}
      height={light ? 122 : 724}
      alt={light ? 'AstraReckon' : 'AstraReckon — Growth through innovation, made simple'}
      decoding="async"
    />
  )
}
