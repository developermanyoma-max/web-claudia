import { pymeNote, solutions } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Solutions() {
  return (
    <section className="section solutions" id="soluciones" aria-labelledby="soluciones-titulo" tabIndex={-1}>
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Soluciones</p>
          <h2 id="soluciones-titulo">Cómo se conduce un encargo</h2>
          <p className="lede">
            El enfoque sigue la práctica real de planeación, supervisión, calidad normativa e informe a la dirección.
          </p>
        </Reveal>

        <ol className="step-grid">
          {solutions.map((item, index) => (
            <Reveal as="li" key={item.step} className="step-card" delay={index * 70}>
              <span className="step-card__index">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="pyme-note">
          <h3>{pymeNote.title}</h3>
          <p>{pymeNote.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
