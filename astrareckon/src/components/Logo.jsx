// 648×216 WebP of 'AstraReckon Teamwork Logo.png' (2172×724, 630 KB): sharp at 3× the 72px header height
import teamworkLogo from '../assets/brand/astrareckon-logo-teamwork.webp'
import logoLight from '../assets/brand/astrareckon-logo-light.png'

// The supplied teamwork logo includes the tagline and has a transparent background.
// Keep the light variant for dark surfaces where the supplied artwork would lose contrast.
export default function Logo({ light = false, className = '' }) {
  const src = light ? logoLight : teamworkLogo
  return (
    <img
      className={`logo ${!light ? 'logo--teamwork' : ''} ${className}`}
      src={src}
      width={light ? 540 : 648}
      height={light ? 122 : 216}
      alt={light ? 'AstraReckon' : 'AstraReckon — Growth through innovation, made simple'}
      decoding="async"
    />
  )
}
