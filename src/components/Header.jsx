import { useEffect, useId, useRef, useState } from 'react'
import { nav, profile } from '../data/content.js'
import useActiveSection from '../hooks/useActiveSection.js'

const MOBILE_NAV = '(max-width: 900px)'
const SECTION_IDS = ['inicio', 'servicios', 'perfil', 'trayectoria', 'formacion', 'soluciones', 'contacto']
const NAV_MATCH = {
  inicio: 'inicio',
  servicios: 'servicios',
  perfil: 'perfil',
  trayectoria: 'trayectoria',
  formacion: 'perfil',
  soluciones: 'soluciones',
}

function moveFocusToSection(id) {
  const section = document.getElementById(id)
  if (!section) return
  section.focus({ preventScroll: true })
}

export default function Header() {
  const section = useActiveSection(SECTION_IDS)
  const active = NAV_MATCH[section] ?? ''
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)
  const panelId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const media = window.matchMedia(MOBILE_NAV)
    const onChange = () => {
      if (!media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const panel = document.getElementById(panelId)
    panel?.focus({ preventScroll: true })
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, panelId])

  function onNavigate(event) {
    const id = event.currentTarget.getAttribute('href')?.replace('#', '')
    setOpen(false)
    if (id) window.requestAnimationFrame(() => moveFocusToSection(id))
  }

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="wrap site-header__bar">
        <a className="brand" href="#inicio" onClick={onNavigate}>
          <span className="brand__name">{profile.brand}</span>
          <span className="brand__role">{profile.role}</span>
        </a>

        <div className="site-header__tools">
          <nav
            id={panelId}
            className={open ? 'site-nav is-open' : 'site-nav'}
            aria-label="Principal"
            tabIndex={-1}
          >
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={active === item.id ? 'page' : undefined}
                    onClick={onNavigate}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="btn btn--navy btn--compact" href="#contacto" onClick={onNavigate}>
            Contactar
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-toggle__icon">
              {open ? (
                <path d="M6 6 L18 18 M18 6 L6 18" />
              ) : (
                <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
