import { contact, nav, profile } from '../data/content.js'

const links = [
  ...nav,
  { href: '#formacion', id: 'formacion', label: 'Formación' },
  { href: '#contacto', id: 'contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <p className="site-footer__name">{profile.brand}</p>
          <p className="site-footer__role">{profile.identity}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul>
            {links.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__contact">
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a href={contact.emailHref}>{contact.email}</a>
        </div>
      </div>
      <div className="wrap site-footer__legal">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
