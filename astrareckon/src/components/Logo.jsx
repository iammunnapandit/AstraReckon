import logo from '../assets/brand/astrareckon-logo.png'
import logoLight from '../assets/brand/astrareckon-logo-light.png'
import logoTagline from '../assets/brand/astrareckon-logo-tagline.png'

// Official AstraReckon logo (from the supplied artwork, background removed).
// Default artwork is for light surfaces; `light` swaps navy for white (gold kept) for dark surfaces.
export default function Logo({ tagline = false, light = false, className = '' }) {
  const src = tagline ? logoTagline : light ? logoLight : logo
  return (
    <img
      className={`logo ${tagline ? 'logo--tagline' : ''} ${className}`}
      src={src}
      width={tagline ? 1020 : 540}
      height={tagline ? 231 : 122}
      alt="AstraReckon"
      decoding="async"
    />
  )
}
