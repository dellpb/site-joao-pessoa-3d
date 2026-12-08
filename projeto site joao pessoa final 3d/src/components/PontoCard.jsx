import { MapPin, Lightbulb, Clock, Ticket, Sparkles } from 'lucide-react'

// EFEITO 8: sobreposição. Cada ponto fica "grudado" no topo (position: sticky) e o próximo o cobre.
// PROPS: ponto (objeto de data/pontosTuristicos.js), invertido (lado da imagem) e camada (posição na pilha).
export default function PontoCard({ ponto, invertido, camada }) {
  return (
    <article
      className={invertido ? 'ponto ponto--invertido' : 'ponto'}
      style={{ '--camada': camada }}
    >
      <div className="ponto__midia">
        <img className="ponto__imagem" src={ponto.imagem} alt={ponto.textoAlternativo} loading="lazy" />
        {ponto.categoria && <span className="ponto__categoria">{ponto.categoria}</span>}
      </div>

      <div className="ponto__texto">
        <h2>{ponto.nome}</h2>
        <p className="praia__bairro">
          <MapPin size={15} aria-hidden="true" /> {ponto.bairro}
        </p>

        {(ponto.horario || ponto.entrada) && (
          <div className="ponto__meta">
            {ponto.horario && (
              <span className="ponto__meta-item">
                <Clock size={14} aria-hidden="true" /> {ponto.horario}
              </span>
            )}
            {ponto.entrada && (
              <span className="ponto__meta-item">
                <Ticket size={14} aria-hidden="true" /> {ponto.entrada}
              </span>
            )}
          </div>
        )}

        <p>{ponto.descricao}</p>

        {ponto.historia && <p className="ponto__historia">{ponto.historia}</p>}

        {Array.isArray(ponto.destaques) && ponto.destaques.length > 0 && (
          <ul className="ponto__destaques">
            {ponto.destaques.map((item) => (
              <li key={item}>
                <Sparkles size={13} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <p className="ponto__dica">
          <Lightbulb size={16} aria-hidden="true" /> <span>{ponto.dica}</span>
        </p>
      </div>
    </article>
  )
}
