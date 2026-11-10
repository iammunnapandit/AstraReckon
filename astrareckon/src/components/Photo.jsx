import { photo } from '../data/photos'

// Responsive photo with the site-wide colour treatment and a quiet fade-in.
export default function Photo({ name, alt, sizes = '100vw', eager = false, position, className = '', reveal = true }) {
  const { src, sm } = photo(name)
  return (
    <div className={`photo ${className}`} data-reveal={reveal ? 'image' : undefined}>
      <img
        src={src}
        srcSet={sm !== src ? `${sm} 900w, ${src} 1920w` : undefined}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  )
}
