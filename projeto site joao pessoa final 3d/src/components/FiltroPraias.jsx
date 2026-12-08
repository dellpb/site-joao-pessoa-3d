import { Search } from 'lucide-react'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'

export default function FiltroPraias({
  busca,
  aoBuscar,
  tipos,
  tipoAtivo,
  aoEscolherTipo,
  somenteFavoritas,
  aoAlternarFavoritas,
}) {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  return (
    <div className="filtro">
      <label className="filtro__busca">
        <Search size={18} aria-hidden="true" />
        <span className="visualmente-oculto">{t.praias.buscarLabel}</span>
        <input
          type="search"
          placeholder={t.praias.buscarPlaceholder}
          value={busca}
          onChange={(evento) => aoBuscar(evento.target.value)}
        />
      </label>

      <div className="filtro__tipos" role="group" aria-label={t.praias.filtrarTipo}>
        {['Todas', ...tipos].map((tipo) => (
          <button
            key={tipo}
            type="button"
            className={tipo === tipoAtivo ? 'chip chip--ativo' : 'chip'}
            aria-pressed={tipo === tipoAtivo}
            onClick={() => aoEscolherTipo(tipo)}
          >
            {tipo === 'Todas' ? t.praias.todas : tipo}
          </button>
        ))}
      </div>

      <label className="filtro__favoritas">
        <input type="checkbox" checked={somenteFavoritas} onChange={aoAlternarFavoritas} />
        {t.praias.soFavoritas}
      </label>
    </div>
  )
}
