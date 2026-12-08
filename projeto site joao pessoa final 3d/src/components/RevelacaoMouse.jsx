import { useState } from 'react'

// EFEITO 10: revelação com mouse. Uma máscara circular segue o cursor (ou o dedo)
// e mostra a imagem da noite por cima da imagem do dia.
// PROPS: imagemDia, imagemNoite e os textos alternativos.
// ESTADO: posição do cursor e se o ponteiro está sobre a imagem.
export default function RevelacaoMouse({ imagemDia, textoDia, imagemNoite, textoNoite }) {
  const [ponteiro, setPonteiro] = useState({ x: 0, y: 0, dentro: false })

  function mover(evento) {
    const caixa = evento.currentTarget.getBoundingClientRect()
    setPonteiro({ x: evento.clientX - caixa.left, y: evento.clientY - caixa.top, dentro: true })
  }

  return (
    <div
      className="revelacao"
      onPointerMove={mover}
      onPointerDown={mover}
      onPointerLeave={() => setPonteiro((atual) => ({ ...atual, dentro: false }))}
      style={{
        '--x': `${ponteiro.x}px`,
        '--y': `${ponteiro.y}px`,
        '--raio': ponteiro.dentro ? '140px' : '1px',
      }}
    >
      <img className="revelacao__imagem" src={imagemDia} alt={textoDia} />
      <img className="revelacao__imagem revelacao__noite" src={imagemNoite} alt={textoNoite} />
    </div>
  )
}
