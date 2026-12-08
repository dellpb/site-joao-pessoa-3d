import { lazy, Suspense, useState } from 'react'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'

const CenaFarol = lazy(() => import('./CenaFarol'))

function temWebGL() {
  try {
    const tela = document.createElement('canvas')
    return Boolean(tela.getContext('webgl2') || tela.getContext('webgl'))
  } catch {
    return false
  }
}

export default function Farol3D({ titulo, texto, imagemReserva, textoAlternativo }) {
  const [suportaWebGL] = useState(temWebGL)
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  return (
    <section className="farol3d" aria-label={titulo}>
      <div className="farol3d__texto">
        <h2>{titulo}</h2>
        <p>{texto}</p>
      </div>
      <div className="farol3d__cena farol3d__cena--cyberpunk">
        {suportaWebGL ? (
          <Suspense fallback={<p className="farol3d__aviso">{t.pontos.carregando3d}</p>}>
            <CenaFarol />
          </Suspense>
        ) : (
          <img src={imagemReserva} alt={textoAlternativo} />
        )}

        {/* Camada HUD Cyberpunk sobreposta */}
        <div className="farol3d__hud" aria-hidden="true">
          <div className="farol3d__hud-grid" />
          <div className="farol3d__hud-moldura" />
          <div className="farol3d__hud-topo-esq">
            <span>SYS: FAROL_CABO_BRANCO //</span>
            <span>360° ORBIT ACTIVE</span>
          </div>
          <div className="farol3d__hud-eixos">
            <svg viewBox="0 0 64 64" width="54" height="54">
              <line x1="32" y1="36" x2="32" y2="12" stroke="#7dd3fc" strokeWidth="1.4" />
              <polygon points="32,8 29,14 35,14" fill="#7dd3fc" />
              <text x="29" y="7" fill="#7dd3fc" fontSize="7" fontFamily="monospace">Y</text>
              <line x1="32" y1="36" x2="14" y2="48" stroke="#f43f5e" strokeWidth="1.4" />
              <polygon points="11,50 17,49 14,44" fill="#f43f5e" />
              <text x="4" y="52" fill="#f43f5e" fontSize="7" fontFamily="monospace">X</text>
              <line x1="32" y1="36" x2="50" y2="48" stroke="#f43f5e" strokeWidth="1.4" />
              <polygon points="53,50 50,44 47,49" fill="#f43f5e" />
              <text x="54" y="52" fill="#f43f5e" fontSize="7" fontFamily="monospace">Z</text>
            </svg>
          </div>
          <div className="farol3d__hud-base-dir">
            <span>GRID: LESTE-07°08&apos;S</span>
          </div>
        </div>
      </div>
    </section>
  )
}
