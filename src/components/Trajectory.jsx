import { useId, useState } from 'react'
import { firmRoles, publicRole } from '../data/content.js'
import Reveal from './Reveal.jsx'

function Job({ job, open, onToggle }) {
  const reactId = useId()
  const panelId = `${reactId}-panel`
  const buttonId = `${reactId}-button`

  return (
    <article className={job.current ? 'job is-current' : 'job'}>
      <h3>
        <button
          id={buttonId}
          type="button"
          className="job__trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="job__period">{job.period}</span>
          <span className="job__role">{job.role}</span>
          <span className="job__org">{job.org}</span>
          <span className="job__summary">{job.summary}</span>
          <span className="job__state" aria-hidden="true">
            {open ? 'Ocultar detalle' : 'Ver detalle'}
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <div className="job__body">
          {job.groups.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Trajectory() {
  const [openId, setOpenId] = useState(firmRoles[0].id)

  function toggle(id) {
    setOpenId((current) => (current === id ? '' : id))
  }

  return (
    <section className="section trajectory" id="trayectoria" aria-labelledby="trayectoria-titulo" tabIndex={-1}>
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Trayectoria</p>
          <h2 id="trayectoria-titulo">Experiencia en firma y en el sector público</h2>
          <p className="lede">
            Trayectoria profesional desarrollada en organizaciones del sector privado y entidades del sector público. Experiencia en auditoría financiera, control interno, revisoría fiscal y cumplimiento normativo.
          </p>
        </Reveal>

        <div className="trajectory__layout">
          <Reveal>
            <p className="block-label">Firma de auditoría</p>
            <div className="job-list">
              {firmRoles.map((job) => (
                <Job
                  key={job.id}
                  job={job}
                  open={openId === job.id}
                  onToggle={() => toggle(job.id)}
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="block-label">Sector público · en paralelo</p>
            <article className="job is-current is-static">
              <h3 className="job__static-title">
                <span className="job__period">{publicRole.period}</span>
                <span className="job__role">{publicRole.role}</span>
                <span className="job__org">{publicRole.org}</span>
              </h3>
              <p className="job__note">{publicRole.note}</p>
              <ul className="job__plain">
                {publicRole.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
