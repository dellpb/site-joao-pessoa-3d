import { useState } from 'react'

// EFEITO 2: imagem em 3D. A inclinação segue o mouse/toque com perspectiva profunda e brilho especular.
// PROPS: imagem e textoAlternativo.
export default function ImagemTilt({ imagem, textoAlternativo }) {
  const [estado, setEstado] = useState({ rx: 0, ry: 0, bx: 50, by: 50, ativo: false })

  function mover(evento) {
    const caixa = evento.currentTarget.getBoundingClientRect()
    const nx = (evento.clientX - caixa.left) / caixa.width
    const ny = (evento.clientY - caixa.top) / caixa.height
    const px = nx - 0.5
    const py = ny - 0.5
    setEstado({
      rx: -py * 24,
      ry: px * 26,
      bx: Math.round(nx * 100),
      by: Math.round(ny * 100),
      ativo: true,
    })
  }

  function sair() {
    setEstado({ rx: 0, ry: 0, bx: 50, by: 50, ativo: false })
  }

  return (
    <div
      className="tilt"
      onPointerMove={mover}
      onPointerLeave={sair}
      style={{ perspective: '950px' }}
    >
      <div
        className="tilt__cartao"
        style={{
          transform: `rotateX(${estado.rx}deg) rotateY(${estado.ry}deg) scale(${estado.ativo ? 1.03 : 1})`,
          transition: estado.ativo ? 'transform 0.08s ease-out' : 'transform 0.45s ease-out',
        }}
      >
        <img
          className="tilt__imagem"
          src={imagem}
          alt={textoAlternativo}
        />
        <div
          className="tilt__brilho"
          aria-hidden="true"
          style={{
            opacity: estado.ativo ? 0.35 : 0,
            background: `radial-gradient(circle at ${estado.bx}% ${estado.by}%, rgba(255,255,255,0.65), transparent 62%)`,
          }}
        />
      </div>
    </div>
  )
}
