const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  'aria-hidden': true,
  focusable: 'false',
  className: 'icon',
}

export function IconAudit() {
  return (
    <svg {...base}>
      <circle cx="20" cy="20" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M26.2 26.2 L35 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16.5 20.2 h7.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17.8 16.8 l2.2 2.2 4.4-4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconFinance() {
  return (
    <svg {...base}>
      <ellipse cx="18" cy="16" rx="8" ry="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 16 v6.5 c0 1.8 3.6 3.2 8 3.2 s8-1.4 8-3.2 V16" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 22.5 v6.5 c0 1.8 3.6 3.2 8 3.2 s8-1.4 8-3.2 v-6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M30 30.5 l4.2-5 3.2 2.4 5.2-6.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38.6 21.2 h4.2 v4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconCompliance() {
  return (
    <svg {...base}>
      <path d="M24 8.5 l11 4.2 v9.2 c0 7.2-4.6 12.2-11 14.6 c-6.4-2.4-11-7.4-11-14.6 v-9.2 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17.5 23.2 l3.4 3.4 8.2-8.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconMethod() {
  return (
    <svg {...base}>
      <rect x="9" y="10" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="27" y="10" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="18" y="27" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M21 16.5 h6 M33 22 v5 M24 27 v-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconChat() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="icon icon--chat">
      <path
        d="M6 16.5 V7.8 A2.2 2.2 0 0 1 8.2 5.6 h7.6 A2.2 2.2 0 0 1 18 7.8 v5.2 a2.2 2.2 0 0 1-2.2 2.2 H9.2 L6 18.4 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const iconMap = {
  audit: IconAudit,
  finance: IconFinance,
  compliance: IconCompliance,
  method: IconMethod,
}

export function ServiceIcon({ name }) {
  const Icon = iconMap[name] ?? IconAudit
  return <Icon />
}
