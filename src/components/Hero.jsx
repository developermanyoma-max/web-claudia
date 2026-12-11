import { hero } from '../data/content.js'
import HeroArt from './HeroArt.jsx'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-titulo" tabIndex={-1}>
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="inicio-titulo">{hero.title}</h1>
          <p className="lede">{hero.lede}</p>
          <div className="hero__actions">
            <a className="btn btn--bronze" href={hero.primary.href}>
              {hero.primary.label}
            </a>
            <a className="btn btn--ghost" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
          <ul className="fact-list">
            {hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}
