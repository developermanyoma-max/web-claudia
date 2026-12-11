import { useEffect, useId, useRef, useState } from 'react'
import { contact, faqs } from '../data/content.js'
import { IconChat } from './Icons.jsx'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(faqs[0].id)
  const panelId = useId()
  const buttonRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    panelRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  function goToForm() {
    setOpen(false)
    const section = document.getElementById('contacto')
    section?.scrollIntoView()
    window.requestAnimationFrame(() => {
      document.getElementById('nombre')?.focus()
    })
  }

  return (
    <div className="chat">
      <div
        ref={panelRef}
        id={panelId}
        className="chat__panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby={`${panelId}-title`}
        tabIndex={-1}
        hidden={!open}
      >
        <div className="chat__head">
          <div>
            <p className="eyebrow">Contacto directo</p>
            <p id={`${panelId}-title`} className="chat__title">Chat de soporte</p>
          </div>
          <button
            type="button"
            className="chat__close"
            onClick={() => {
              setOpen(false)
              buttonRef.current?.focus()
            }}
          >
            Cerrar
          </button>
        </div>
        <p className="chat__note">
          Este panel reúne el teléfono, el correo y respuestas tomadas de la hoja de vida. No es una conversación automatizada.
        </p>
        <ul className="chat__actions">
          <li>
            <a href={contact.phoneHref}>Llamar al {contact.phoneDisplay}</a>
          </li>
          <li>
            <a href={contact.emailHref}>Escribir a {contact.email}</a>
          </li>
        </ul>
        <div className="chat__faqs">
          {faqs.map((faq) => {
            const expanded = faqOpen === faq.id
            return (
              <div key={faq.id} className="chat__faq">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setFaqOpen(expanded ? '' : faq.id)}
                >
                  {faq.question}
                </button>
                {expanded && <p>{faq.answer}</p>}
              </div>
            )
          })}
        </div>
        <button type="button" className="btn btn--navy btn--block" onClick={goToForm}>
          Ir al formulario
        </button>
      </div>

      <button
        ref={buttonRef}
        type="button"
        className="chat__launcher"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <IconChat />
        <span>Chat de soporte</span>
      </button>
    </div>
  )
}
