import { useState } from 'react'

// Logomarca 3D exclusiva com temática praieira: Sol nascente do extremo leste,
// Farol do Cabo Branco, coqueiro estilizado, ondas em relevo 3D e brilho especular interativo.
export default function LogoPraieiro3D({ compacto = false }) {
  const [inclinacao, setInclinacao] = useState({ x: 0, y: 0 })

  function aoMover(evento) {
    const rect = evento.currentTarget.getBoundingClientRect()
    const px = (evento.clientX - rect.left) / rect.width - 0.5
    const py = (evento.clientY - rect.top) / rect.height - 0.5
    setInclinacao({ x: -py * 18, y: px * 22 })
  }

  return (
    <div
      className={compacto ? 'logo3d-praia logo3d-praia--compacto' : 'logo3d-praia'}
      onPointerMove={aoMover}
      onPointerLeave={() => setInclinacao({ x: 0, y: 0 })}
      style={{
        transform: `perspective(650px) rotateX(${inclinacao.x}deg) rotateY(${inclinacao.y}deg)`,
      }}
    >
      <div className="logo3d-praia__medalha" aria-hidden="true">
        <svg viewBox="0 0 88 88" className="logo3d-praia__svg">
          <defs>
            {/* Céu tropical com profundidade 3D */}
            <linearGradient id="jpCeu3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="55%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#073b4c" />
            </linearGradient>

            {/* Sol dourado em relevo */}
            <radialGradient id="jpSol3D" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#fff3b0" />
              <stop offset="45%" stopColor="#ffb703" />
              <stop offset="100%" stopColor="#fb8500" />
            </radialGradient>

            {/* Areia dourada e ondas turquesa */}
            <linearGradient id="jpOndaFundo" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0e7490" />
            </linearGradient>

            <linearGradient id="jpOndaFrente" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="50%" stopColor="#ecfeff" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>

            <linearGradient id="jpAreia3D" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            <filter id="jpSombra3D" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#041f2a" floodOpacity="0.48" />
            </filter>
          </defs>

          {/* Base circular com borda metálica dourada */}
          <circle cx="44" cy="44" r="41" fill="url(#jpCeu3D)" stroke="#ffb703" strokeWidth="3" />
          <circle cx="44" cy="44" r="37.5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

          {/* Raios suaves do sol nascente */}
          <g opacity="0.32" stroke="#ffe29a" strokeWidth="1.6" strokeLinecap="round">
            <line x1="57" y1="15" x2="57" y2="10" />
            <line x1="68" y1="20" x2="72" y2="16" />
            <line x1="72" y1="31" x2="77" y2="31" />
            <line x1="46" y1="20" x2="42" y2="16" />
          </g>

          {/* Sol 3D */}
          <circle cx="57" cy="31" r="12.5" fill="url(#jpSol3D)" filter="url(#jpSombra3D)" />

          {/* Falésia e Farol do Cabo Branco em relevo */}
          <path d="M11 55 Q24 46 37 54 L37 64 L11 64 Z" fill="#c86d51" />
          <g filter="url(#jpSombra3D)">
            <polygon points="21,51 27,51 25.6,31 22.4,31" fill="#ffffff" />
            <rect x="21.8" y="37" width="4.4" height="3.2" fill="#f25c54" rx="0.5" />
            <rect x="21.3" y="43.5" width="5.4" height="3.2" fill="#f25c54" rx="0.5" />
            <rect x="21.5" y="28.5" width="5" height="2.6" fill="#073b4c" rx="0.6" />
            <polygon points="21.5,28.5 26.5,28.5 24,24.5" fill="#f25c54" />
            {/* Facho de luz do farol */}
            <polygon points="26.5,29.5 48,23 48,34" fill="rgba(255, 243, 176, 0.35)" />
          </g>

          {/* Coqueiro praieiro à direita */}
          <g filter="url(#jpSombra3D)">
            <path d="M68 57 Q65 44 69 34" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M69 34 Q60 30 55 35" fill="none" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M69 34 Q63 26 58 27" fill="none" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M69 34 Q75 27 80 31" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M69 34 Q76 33 79 39" fill="none" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Camadas de ondas 3D e faixa de areia */}
          <path
            d="M6 56 Q24 50 44 56 T82 56 L82 72 L6 72 Z"
            fill="url(#jpOndaFundo)"
          />
          <path
            d="M7 61 Q27 55 46 61 T81 61 L81 74 L7 74 Z"
            fill="url(#jpOndaFrente)"
            opacity="0.92"
          />
          <path
            d="M11 67 Q44 62 77 67 A38 38 0 0 1 11 67 Z"
            fill="url(#jpAreia3D)"
          />

          {/* Reflexo vítreo superior 3D */}
          <ellipse cx="36" cy="18" rx="18" ry="7" fill="rgba(255,255,255,0.22)" transform="rotate(-18 36 18)" />
        </svg>
      </div>

      <div className="logo3d-praia__texto">
        <span className="logo3d-praia__titulo" data-texto="João Pessoa">
          João Pessoa
        </span>
        {!compacto && (
          <span className="logo3d-praia__sub">PORTA DO SOL · PARAÍBA</span>
        )}
      </div>
    </div>
  )
}
