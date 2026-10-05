import { OPERATING_MESSAGE } from '../data/content'

// The core operating message (doc 2) as a chain of steps joined by gold arrows
export default function Flow({ className = '' }) {
  return (
    <ol className={`flow ${className}`} aria-label="How we approach every engagement">
      {OPERATING_MESSAGE.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}
