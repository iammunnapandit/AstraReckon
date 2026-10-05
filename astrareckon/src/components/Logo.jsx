// 736×180 WebP of 'AstraReckon Teamwork Logo.png' (2172×724, 630 KB), cropped to the artwork:
// the original's transparent margins made the logo read smaller than its box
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
      width={light ? 540 : 736}
      height={light ? 122 : 180}
      alt={light ? 'AstraReckon' : 'AstraReckon — Growth through innovation, made simple'}
      decoding="async"
    />
  )
}
