import { certifications, education } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section className="section education" id="formacion" aria-labelledby="formacion-titulo" tabIndex={-1}>
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Formación</p>
          <h2 id="formacion-titulo">Formación académica y certificaciones</h2>
        </Reveal>

        <ul className="degree-grid">
          {education.map((item, index) => (
            <Reveal as="li" key={item.id} className="degree-card" delay={index * 70}>
              <h3>{item.title}</h3>
              <p>{item.school}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <h3 className="certs__title">Certificaciones</h3>
          <ul className="cert-list">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
