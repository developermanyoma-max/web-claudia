import { achievements, profile, profileCopy } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Profile() {
  return (
    <section className="section profile" id="perfil" aria-labelledby="perfil-titulo" tabIndex={-1}>
      <div className="wrap profile__grid">
        <Reveal>
          <p className="eyebrow">Perfil ejecutivo</p>
          <h2 id="perfil-titulo">{profile.name}</h2>
          <p className="profile__identity">{profile.identity}</p>
          <blockquote className="pullquote">
            <p>{profileCopy.quote}</p>
          </blockquote>
          {profileCopy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <a className="text-link" href="#formacion">
              Ver formación y certificaciones
            </a>
          </p>
        </Reveal>

        <Reveal as="div" delay={80}>
          <div className="achievement-panel">
            <h3>Logros clave</h3>
            <ol className="achievement-list">
              {achievements.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
