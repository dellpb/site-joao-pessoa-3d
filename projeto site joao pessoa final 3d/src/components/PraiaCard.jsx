import { Heart } from 'lucide-react'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'

export default function PraiaCard({ praia, favorita, aoFavoritar }) {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  return (
    <article className="praia">
      {praia.imagem && (
        <div className="praia__midia">
          <img
            className="praia__imagem"
            src={praia.imagem}
            alt={praia.textoAlternativo || praia.nome}
            loading="lazy"
          />
        </div>
      )}
      <div className="praia__corpo">
        <div className="praia__topo">
          <span className="praia__tipo">{praia.tipo}</span>
          <button
            type="button"
            className={favorita ? 'favorito favorito--ativo' : 'favorito'}
            aria-pressed={favorita}
            aria-label={favorita ? t.praias.desfavoritar(praia.nome) : t.praias.favoritar(praia.nome)}
            onClick={() => aoFavoritar(praia.id)}
          >
            <Heart size={20} fill={favorita ? 'currentColor' : 'none'} />
          </button>
        </div>
        <h3>{praia.nome}</h3>
        <p className="praia__bairro">{praia.bairro}</p>
        <p>{praia.descricao}</p>
      </div>
    </article>
  )
}
