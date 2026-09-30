import { STATS } from '../data/content'

export default function Stats() {
  return (
    <section className="stats section--alt" aria-labelledby="stats-title">
      <div className="container">
        <div className="stats__head">
          <h2 id="stats-title" className="label">AstraReckon in numbers</h2>
          <p className="placeholder-note">Replace XX with verified figures</p>
        </div>
        <ul className="stats__row">
          {STATS.map(([n, label], i) => (
            <li key={label} data-reveal style={{ '--d': `${i * 0.05}s` }}>
              <strong>{n}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
