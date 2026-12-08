import { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// EFEITO 3: efeito líquido. Filtro SVG (feTurbulence + feDisplacementMap) animado no hover.
// PROPS: texto. Sem hover (ou com movimento reduzido) o título fica estático.
export default function TituloLiquido({ texto }) {
  const id = useId().replace(/:/g, '')
  const [ativo, setAtivo] = useState(false)
  const ruido = useRef(null)
  const deslocamento = useRef(null)
  const reduzir = useReducedMotion()

  useEffect(() => {
    if (!ativo || reduzir) return undefined
    let quadro
    let t = 0
    const animar = () => {
      t += 0.02
      ruido.current?.setAttribute('baseFrequency', `${0.012 + Math.sin(t) * 0.004} ${0.03 + Math.cos(t * 1.3) * 0.01}`)
      deslocamento.current?.setAttribute('scale', String(18 + Math.sin(t * 2) * 8))
      quadro = requestAnimationFrame(animar)
    }
    quadro = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(quadro)
  }, [ativo, reduzir])

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id={id}>
          <feTurbulence ref={ruido} type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" result="ruido" />
          <feDisplacementMap ref={deslocamento} in="SourceGraphic" in2="ruido" scale="18" />
        </filter>
      </svg>
      <h1
        className="titulo-liquido"
        style={{ filter: ativo && !reduzir ? `url(#${id})` : 'none' }}
        onPointerEnter={() => setAtivo(true)}
        onPointerLeave={() => setAtivo(false)}
      >
        {texto}
      </h1>
    </>
  )
}
