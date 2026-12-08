import { Clock } from 'lucide-react'

// EFEITO 6: preço em vidro (glassmorphism) sobre fotografia real com overlay sutil.
// PROPS: passeio (objeto de data/passeios.js).
export default function CartaoPasseio({ passeio }) {
  const [corA, corB] = passeio.cores
  const fundo = passeio.imagem
    ? `linear-gradient(180deg, rgba(7, 35, 48, 0.42) 0%, rgba(7, 35, 48, 0.72) 100%), url(${passeio.imagem}) center/cover no-repeat`
    : `linear-gradient(145deg, ${corA}, ${corB})`

  return (
    <article className="passeio" style={{ background: fundo }}>
      <h3>{passeio.nome}</h3>
      <div className="vidro">
        <span className="vidro__preco">{passeio.preco}</span>
        <span className="vidro__unidade">{passeio.unidade}</span>
        <span className="vidro__duracao">
          <Clock size={14} aria-hidden="true" /> {passeio.duracao}
        </span>
      </div>
    </article>
  )
}
