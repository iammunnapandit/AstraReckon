// Every photo on the page lives in src/assets/photos as <name>.webp (1920w)
// plus <name>-sm.webp (900w). Sources are listed in photos.txt at the project root.
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })

export function photo(name) {
  const src = files[`../assets/photos/${name}.webp`]
  const sm = files[`../assets/photos/${name}-sm.webp`]
  if (!src) throw new Error(`Missing photo: ${name}`)
  return { src, sm: sm || src }
}
