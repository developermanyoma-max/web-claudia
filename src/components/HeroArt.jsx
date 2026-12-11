function starPoints(cx, cy, outer, inner, rotation = -Math.PI / 2) {
  const coords = []
  for (let index = 0; index < 8; index += 1) {
    const radius = index % 2 === 0 ? outer : inner
    const angle = rotation + (Math.PI / 4) * index
    coords.push(`${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`)
  }
  return coords.join(' ')
}

function CoinStack({ x, y, count }) {
  return Array.from({ length: count }, (_, index) => {
    const cy = y - index * 12
    return (
      <g key={`${x}-${index}`}>
        <ellipse cx={x} cy={cy + 5} rx="36" ry="12" fill="#C6A15A" />
        <ellipse cx={x} cy={cy} rx="36" ry="12" fill="url(#coinFace)" stroke="#8A6430" strokeWidth="1.1" />
      </g>
    )
  })
}

const cardinal = starPoints(478, 262, 104, 24)
const ordinal = starPoints(478, 262, 64, 18, -Math.PI / 2 + Math.PI / 4)

export default function HeroArt() {
  return (
    <div className="hero__art">
      <svg viewBox="0 0 700 580" role="presentation" focusable="false" aria-hidden="true">
        <defs>
          <linearGradient id="ribbonGold" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#F4E7CB" />
            <stop offset="0.5" stopColor="#E2C78C" />
            <stop offset="1" stopColor="#C6A36A" />
          </linearGradient>
          <linearGradient id="coinFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FBF3E2" />
            <stop offset="0.5" stopColor="#E8CC90" />
            <stop offset="1" stopColor="#C6A15A" />
          </linearGradient>
          <linearGradient id="navyBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#31466F" />
            <stop offset="1" stopColor="#1B2744" />
          </linearGradient>
        </defs>

        <path
          d="M-20 430 C 150 330, 250 520, 430 390 S 640 210, 760 150"
          fill="none"
          stroke="#F3E6CC"
          strokeWidth="92"
          strokeLinecap="round"
        />
        <path
          d="M40 150 C 180 80, 300 210, 470 120 S 680 40, 760 20"
          fill="none"
          stroke="url(#ribbonGold)"
          strokeWidth="34"
          strokeLinecap="round"
          opacity="0.95"
        />

        <g transform="translate(28 188)">
          <rect x="0" y="118" width="30" height="96" rx="5" fill="url(#navyBar)" />
          <rect x="46" y="72" width="30" height="142" rx="5" fill="#C6A36A" />
          <rect x="92" y="28" width="30" height="186" rx="5" fill="url(#navyBar)" />
          <rect x="138" y="86" width="30" height="128" rx="5" fill="#E4C98A" />
          <path
            d="M12 150 C 48 92, 86 70, 128 36"
            fill="none"
            stroke="#1B2744"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M118 42 l18 -12 -4 20" fill="none" stroke="#1B2744" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g fill="none" stroke="#1B2744" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M196 430 l20 15 -20 15" />
          <path d="M222 430 l20 15 -20 15" />
          <path d="M248 430 l20 15 -20 15" />
        </g>

        <g>
          <circle cx="478" cy="262" r="148" fill="#FBF7F0" stroke="#C6A36A" strokeWidth="11" />
          <circle cx="478" cy="262" r="122" fill="none" stroke="#1B2744" strokeWidth="18" />
          <circle cx="478" cy="262" r="108" fill="none" stroke="#E7D3A8" strokeWidth="1.4" strokeDasharray="2 8" />
          <polygon points={cardinal} fill="#1B2744" />
          <polygon points={ordinal} fill="#C6A36A" />
          <circle cx="478" cy="262" r="18" fill="#F4E4C4" stroke="#8A6430" strokeWidth="2" />
          <circle cx="478" cy="262" r="5.5" fill="#1B2744" />
          <path d="M478 128 v16 M478 380 v16 M344 262 h16 M596 262 h16" stroke="#8A6430" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        <g fill="none" stroke="#31466F" strokeWidth="1.5" opacity="0.75">
          <path d="M612 132 h28 v-14" />
          <path d="M624 156 h18" />
          <circle cx="644" cy="132" r="2.4" fill="#31466F" stroke="none" />
          <circle cx="642" cy="156" r="2.4" fill="#C6A36A" stroke="none" />
        </g>

        <g>
          <CoinStack x="318" y="468" count="4" />
          <CoinStack x="392" y="492" count="5" />
          <text
            x="392"
            y="444"
            textAnchor="middle"
            fill="#1B2744"
            fontFamily="Georgia, Palatino, serif"
            fontSize="20"
          >
            $
          </text>
        </g>
      </svg>
    </div>
  )
}
