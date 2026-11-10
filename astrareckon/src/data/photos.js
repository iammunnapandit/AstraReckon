// Responsive photo pairs live at the top level; exact source uploads are kept in /originals.
const webpFiles = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })
const jpegFiles = import.meta.glob('../assets/photos/*.jpg', { eager: true, import: 'default' })
const pngFiles = import.meta.glob('../assets/photos/*.png', { eager: true, import: 'default' })

export function photo(name) {
  const src =
    webpFiles[`../assets/photos/${name}.webp`] ??
    jpegFiles[`../assets/photos/${name}.jpg`] ??
    pngFiles[`../assets/photos/${name}.png`]
  const sm =
    webpFiles[`../assets/photos/${name}-sm.webp`] ??
    jpegFiles[`../assets/photos/${name}-sm.jpg`]
  if (!src) throw new Error(`Missing photo: ${name}`)
  return { src, sm: sm || src }
}
