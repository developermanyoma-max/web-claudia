import { useRef, useState } from 'react'
import { contact, serviceOptions } from '../data/content.js'
import Reveal from './Reveal.jsx'

const INITIAL = {
  nombre: '',
  empresa: '',
  servicio: '',
  mensaje: '',
  website: '',
}

function validate(values) {
  const errors = {}
  if (values.nombre.trim().length < 2) errors.nombre = 'Escribe tu nombre completo.'
  if (values.empresa.trim().length < 2) errors.empresa = 'Indica la empresa u organización.'
  if (!values.servicio) errors.servicio = 'Selecciona un tipo de servicio.'
  if (values.mensaje.trim().length < 20) {
    errors.mensaje = 'Describe el encargo con al menos 20 caracteres.'
  }
  if (values.mensaje.trim().length > 1500) {
    errors.mensaje = 'El mensaje admite hasta 1.500 caracteres.'
  }
  return errors
}

function buildMessage(values) {
  return [
    `Nombre: ${values.nombre.trim()}`,
    `Empresa u organización: ${values.empresa.trim()}`,
    `Tipo de servicio: ${values.servicio}`,
    '',
    values.mensaje.trim(),
  ].join('\n')
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [ready, setReady] = useState(null)
  const [copied, setCopied] = useState(false)
  const formRef = useRef(null)

  function update(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function onBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    const nextValues = { ...values, [name]: event.target.value }
    const nextErrors = validate(nextValues)
    setErrors((current) => {
      const next = { ...current }
      if (nextErrors[name]) next[name] = nextErrors[name]
      else delete next[name]
      return next
    })
  }

  function showError(field) {
    return (touched[field] || submitted) && errors[field]
  }

  function openMail(payload) {
    const subject = `Asesoría — ${payload.servicio} — ${payload.empresa.trim()}`
    const href = `${contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(payload.body)}`
    window.location.href = href
  }

  function onSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    setCopied(false)

    if (values.website.trim()) {
      setReady({ body: '', silent: true })
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    const fields = Object.keys(nextErrors)
    if (fields.length) {
      const node = formRef.current?.querySelector(`[name="${fields[0]}"]`)
      node?.focus()
      return
    }

    const body = buildMessage(values)
    const payload = { ...values, body }
    setReady(payload)
    openMail(payload)
  }

  async function copyMessage() {
    if (!ready?.body) return
    try {
      await navigator.clipboard.writeText(ready.body)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  function reset() {
    setValues(INITIAL)
    setErrors({})
    setTouched({})
    setSubmitted(false)
    setReady(null)
    setCopied(false)
  }

  return (
    <section className="section contact" id="contacto" aria-labelledby="contacto-titulo" tabIndex={-1}>
      <div className="wrap contact__grid">
        <Reveal>
          <p className="eyebrow">Contacto</p>
          <h2 id="contacto-titulo">Conversemos sobre el encargo</h2>
          <p className="lede">
            Llama o escribe directamente. El formulario prepara el mensaje en tu programa de correo y esta página no almacena los datos.
          </p>
          <ul className="contact-list">
            <li>
              <span>Teléfono</span>
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <span>Correo</span>
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <div className="form-card">
            {ready ? (
              <div className="form-success" role="status">
                <h3>Mensaje listo para enviar</h3>
                <p>
                  {ready.silent
                    ? 'No fue posible preparar el correo.'
                    : `Si tu correo no se abrió, escríbenos a ${contact.email} o copia el texto.`}
                </p>
                {!ready.silent && (
                  <>
                    <pre className="form-preview">{ready.body}</pre>
                    <div className="form-success__actions">
                      <button type="button" className="btn btn--bronze" onClick={() => openMail(ready)}>
                        Abrir correo
                      </button>
                      <button type="button" className="btn btn--ghost" onClick={copyMessage}>
                        {copied ? 'Texto copiado' : 'Copiar mensaje'}
                      </button>
                    </div>
                  </>
                )}
                <button type="button" className="text-link" onClick={reset}>
                  Escribir otro mensaje
                </button>
              </div>
            ) : (
              <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="website">Sitio web</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={update}
                  />
                </div>

                {submitted && Object.keys(errors).length > 0 && (
                  <div className="form-summary" role="alert">
                    <p>Revisa estos campos:</p>
                    <ul>
                      {Object.entries(errors).map(([field, message]) => (
                        <li key={field}>
                          <a href={`#${field}`}>{message}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="field">
                  <label htmlFor="nombre">Nombre</label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    autoComplete="name"
                    value={values.nombre}
                    onChange={update}
                    onBlur={onBlur}
                    aria-invalid={showError('nombre') ? 'true' : 'false'}
                    aria-describedby={showError('nombre') ? 'nombre-error' : undefined}
                    required
                  />
                  {showError('nombre') && (
                    <p id="nombre-error" className="field__error">{errors.nombre}</p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="empresa">Empresa u organización</label>
                  <input
                    id="empresa"
                    name="empresa"
                    type="text"
                    autoComplete="organization"
                    value={values.empresa}
                    onChange={update}
                    onBlur={onBlur}
                    aria-invalid={showError('empresa') ? 'true' : 'false'}
                    aria-describedby={showError('empresa') ? 'empresa-error' : undefined}
                    required
                  />
                  {showError('empresa') && (
                    <p id="empresa-error" className="field__error">{errors.empresa}</p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="servicio">Tipo de servicio</label>
                  <select
                    id="servicio"
                    name="servicio"
                    value={values.servicio}
                    onChange={update}
                    onBlur={onBlur}
                    aria-invalid={showError('servicio') ? 'true' : 'false'}
                    aria-describedby={showError('servicio') ? 'servicio-error' : undefined}
                    required
                  >
                    <option value="">Selecciona una opción</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {showError('servicio') && (
                    <p id="servicio-error" className="field__error">{errors.servicio}</p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="mensaje">Mensaje</label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="6"
                    maxLength="1500"
                    value={values.mensaje}
                    onChange={update}
                    onBlur={onBlur}
                    aria-invalid={showError('mensaje') ? 'true' : 'false'}
                    aria-describedby={showError('mensaje') ? 'mensaje-ayuda mensaje-error' : 'mensaje-ayuda'}
                    required
                  />
                  <p id="mensaje-ayuda" className="field__help">
                    {values.mensaje.trim().length}/1500
                  </p>
                  {showError('mensaje') && (
                    <p id="mensaje-error" className="field__error">{errors.mensaje}</p>
                  )}
                </div>

                <button type="submit" className="btn btn--navy btn--block">
                  Preparar correo
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
