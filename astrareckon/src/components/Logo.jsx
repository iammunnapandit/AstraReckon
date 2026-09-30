import logo from '../assets/brand/astrareckon-logo.png'
import logoTagline from '../assets/brand/astrareckon-logo-tagline.png'

// Official AstraReckon logo (from the supplied artwork, background removed).
// Designed for light surfaces — always place it on white/paper.
export default function Logo({ tagline = false, className = '' }) {
  return (
    <img
      className={`logo ${tagline ? 'logo--tagline' : ''} ${className}`}
      src={tagline ? logoTagline : logo}
      width={tagline ? 1020 : 540}
      height={tagline ? 231 : 122}
      alt="AstraReckon"
      decoding="async"
    />
  )
}
