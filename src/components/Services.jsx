import { services } from '../data/content.js'
import { ServiceIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Services() {
  return (
    <section className="section services" id="servicios" aria-labelledby="servicios-titulo" tabIndex={-1}>
      <div className="wrap">
        <Reveal as="header" className="section-head section-head--center">
          <p className="eyebrow">Servicios</p>
          <h2 id="servicios-titulo">Cuatro frentes para la dirección y el aseguramiento</h2>
          <p className="lede">
            Capacidades tomadas de la práctica en auditoría, información financiera, control interno y metodología para PyMEs.
          </p>
        </Reveal>
        <ul className="card-grid">
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} className="service-card" delay={index * 70}>
              <span className="service-card__icon">
                <ServiceIcon name={service.icon} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
